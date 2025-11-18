/**
 * SAQA (South African Qualifications Authority) Integration
 * Handles NLRD verification, gap analysis, and RPL
 */

import axios from 'axios';
import { z } from 'zod';
import { db } from './db';

const SAQA_API_BASE = process.env.SAQA_API_URL!;
const SAQA_API_KEY = process.env.SAQA_API_KEY!;

// Schema for NLRD response
const SAQARecordSchema = z.object({
  saqa_id: z.string(),
  nqf_level: z.number().min(1).max(10),
  qualification_title: z.string(),
  credits_obtained: z.number(),
  achievement_date: z.date().optional(),
  verification_status: z.enum(['verified', 'pending', 'not_found']),
});

type SaqaRecord = z.infer<typeof SAQARecordSchema>;


/**
 * In a real app, this would enroll the user in courses to bridge their skills gap.
 */
async function enrollInGapTraining(userId: string, saqaRecord: SaqaRecord) {
  console.log(`Enrolling user ${userId} in gap training based on SAQA record:`, saqaRecord);
  // This is a mock. In a real app, you would find relevant courses from your DB
  // that cover the gaps and create enrollment records.
  return Promise.resolve();
}

/**
 * Verify learner's qualifications against NLRD
 */
export async function syncSAQARecord(userId: string, saIdNumber: string) {
  // This is a MOCK implementation. In a real scenario, you would make an API call.
  console.log(`Syncing SAQA record for user ${userId} with SA ID ${saIdNumber}`);
  
  if (!SAQA_API_BASE || !SAQA_API_KEY) {
    console.warn("SAQA API environment variables not set. Using mock data.");
    const mockRecord = {
      saqa_id: 'MOCK-60125',
      nqf_level: 3,
      qualification_title: 'Mock NQF 3 Qualification',
      credits_obtained: 120,
      verification_status: 'verified' as const,
    };
    
    await db.userSaqaVerification.create({
      data: {
        user_id: userId,
        ...mockRecord,
      },
    });

    if (mockRecord.nqf_level < 4) { // Employment ready minimum
      await enrollInGapTraining(userId, mockRecord);
    }

    return mockRecord;
  }
  
  try {
    const response = await axios.post(
      `${SAQA_API_BASE}/nlrd/verify`,
      { sa_id_number: saIdNumber },
      {
        headers: {
          'Authorization': `Bearer ${SAQA_API_KEY}`,
          'Content-Type': 'application/json',
        },
        timeout: 10000,
      }
    );

    const saqaRecord = SAQARecordSchema.parse(response.data);

    // Store verification result
    await db.userSaqaVerification.create({
      data: {
        user_id: userId,
        saqa_id: saqaRecord.saqa_id,
        nqf_level: saqaRecord.nqf_level,
        credits_obtained: saqaRecord.credits_obtained,
        verification_status: saqaRecord.verification_status,
      },
    });

    // Auto-enroll in gap training if needed
    if (saqaRecord.nqf_level < 4) { // Employment ready minimum
      await enrollInGapTraining(userId, saqaRecord);
    }

    return saqaRecord;
  } catch (error) {
    console.error('SAQA NLRD API error:', error);
    throw new Error('Failed to verify SAQA record');
  }
}

/**
 * Gap Analysis AI matching
 * Upload CV → AI suggests NQF qualifications
 */
export async function performGapAnalysis(userId: string, cvText: string) {
  // In production: Use OpenAI/Azure AI to parse CV and match to SAQA outcomes
  const mockAnalysis = {
    current_nqf_level: 3,
    potential_nqf_level: 5,
    matched_qualifications: [
      {
        saqa_id: '101697',
        title: 'National Certificate: Electrical Engineering',
        coverage: 0.65,
        gaps: ['AC DC Theory practical', 'Motor control circuits'],
      },
    ],
    recommended_courses: ['electrical-nqf4-wiring', 'electrical-safety-procedures'],
  };

  await db.gapAnalysis.create({
    data: {
      user_id: userId,
      cv_text: cvText,
      analysis_result: mockAnalysis,
    },
  });

  return mockAnalysis;
}
