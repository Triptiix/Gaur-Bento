/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { 
  getFirestore, 
  doc, 
  setDoc, 
  getDocs, 
  getDocFromServer,
  collection, 
  deleteDoc, 
  updateDoc,
  query,
  orderBy
} from 'firebase/firestore';
import { Lead } from './types';
import firebaseConfig from '../firebase-applet-config.json';

// Initialize Firebase SDKs
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId); /* CRITICAL: The app will break without this line */
export const auth = getAuth();
export const googleProvider = new GoogleAuthProvider();

// Standard Operational Types
export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  }
}

// Highly hardened diagnostic error helper for Firestore Permission Verification
export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error Payload: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Validate database connection initially
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn("Please check your Firebase configuration: Firestore appears to be offline.");
    }
  }
}
testConnection();

const LEADS_STORAGE_KEY = 'gaur_bento_leads_inquiries';

// Save lead with Firestore replication
export async function saveLeadLocal(leadData: Omit<Lead, 'id' | 'createdAt' | 'status' | 'remarks'> & { remarks?: string }): Promise<Lead> {
  const leadId = 'lead_' + Math.random().toString(36).substring(2, 11);
  const newLead: Lead = {
    ...leadData,
    id: leadId,
    status: 'Inquiry',
    remarks: leadData.remarks || 'Pre-launch portal lead',
    createdAt: new Date().toISOString()
  };

  // 1. Primary write attempt to Firestore (non-blocking for standard users)
  try {
    const docRef = doc(db, 'leads', leadId);
    await setDoc(docRef, newLead);
    console.log(`Lead document: ${leadId} successfully written trans-continentally to Firestore.`);
  } catch (err) {
    console.warn("Firestore writing skipped or denied. Using static storage. Details:", err);
    // Note: Do not throw error upwards for public lead registration to maintain uninterrupted experience
  }

  // 2. Local persistence sync
  try {
    const existingLeads = getLeadsLocalOnly();
    existingLeads.unshift(newLead);
    localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(existingLeads));
  } catch (err) {
    console.error('Failed to persist lead in local storage:', err);
  }

  return newLead;
}

// Get raw local leads
export function getLeadsLocalOnly(): Lead[] {
  try {
    const rawData = localStorage.getItem(LEADS_STORAGE_KEY);
    if (rawData) {
      return JSON.parse(rawData);
    }
  } catch (err) {
    console.error('Failed to parse leads from local storage:', err);
  }
  return [];
}

// Get leads with Firestore synchronization
export async function getLeadsSynced(): Promise<Lead[]> {
  const localList = getLeadsLocalOnly();
  
  // If broker is logged in with Google, pull direct source coordinates
  if (auth.currentUser) {
    try {
      const q = query(collection(db, 'leads'), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      const cloudLeads: Lead[] = [];
      snapshot.forEach(docSnap => {
        cloudLeads.push(docSnap.data() as Lead);
      });
      console.log(`Fetched ${cloudLeads.length} live leads directly from synchronized cloud.`);
      
      // Update local cache
      localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(cloudLeads));
      return cloudLeads;
    } catch (error) {
      // Diagnostic formatting catch for debugging
      handleFirestoreError(error, OperationType.LIST, 'leads');
    }
  }
  
  return localList;
}

// Update lead status with Firestore replication
export async function updateLeadStatusSynced(leadId: string, status: Lead['status'], remarks: string): Promise<Lead[]> {
  // Update Firestore if authorized
  if (auth.currentUser) {
    try {
      const docRef = doc(db, 'leads', leadId);
      await updateDoc(docRef, { status, remarks });
      console.log(`Document ${leadId} updated in Cloud Firestore.`);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `leads/${leadId}`);
    }
  }

  // Fallback / local update
  try {
    const existingLeads = getLeadsLocalOnly();
    const updatedLeads = existingLeads.map(lead => {
      if (lead.id === leadId) {
        return { ...lead, status, remarks };
      }
      return lead;
    });
    localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(updatedLeads));
    return updatedLeads;
  } catch (err) {
    console.error('Failed to update lead status:', err);
    return getLeadsLocalOnly();
  }
}

// Delete lead with Firestore replication
export async function deleteLeadSynced(leadId: string): Promise<Lead[]> {
  // Update Firestore if authorized
  if (auth.currentUser) {
    try {
      const docRef = doc(db, 'leads', leadId);
      await deleteDoc(docRef);
      console.log(`Document ${leadId} deleted in Cloud Firestore.`);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `leads/${leadId}`);
    }
  }

  // Fallback / local update
  try {
    const existingLeads = getLeadsLocalOnly();
    const filteredLeads = existingLeads.filter(lead => lead.id !== leadId);
    localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(filteredLeads));
    return filteredLeads;
  } catch (err) {
    console.error('Failed to delete lead:', err);
    return getLeadsLocalOnly();
  }
}
