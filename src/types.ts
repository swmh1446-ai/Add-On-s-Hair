/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Service {
  id: string;
  name: string;
  category: 'hair' | 'nails' | 'makeup' | 'packages';
  price: number;
  duration: string;
  description: string;
  tier: 'Premium' | 'Luxury' | 'Signature';
  benefits: string[];
}

export type BookingStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';

export interface Booking {
  id: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  serviceId: string;
  serviceName: string;
  serviceCategory: string;
  date: string;
  time: string;
  notes?: string;
  status: BookingStatus;
  totalPrice: number;
  createdAt: string;
}

export interface Review {
  id: string;
  clientName: string;
  rating: number;
  comment: string;
  serviceCategory: 'Hair' | 'Nails' | 'Makeup' | 'All-in-One';
  date: string;
  reply?: string;
  approved: boolean;
}

export interface StudioStats {
  totalBookings: number;
  completedBookings: number;
  pendingBookings: number;
  estimatedRevenue: number;
  averageRating: number;
}
