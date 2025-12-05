"use client";

import React from 'react';
import Providers from '@/components/Providers';
import ProfilePage from '@/pages/ProfilePage';

export default function Profile() {
  console.log('Profile page rendered');

  return (
    <Providers>
      <ProfilePage />
    </Providers>
  );
}