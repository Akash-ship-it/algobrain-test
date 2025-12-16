import { NextRequest } from 'next/server';
import { verifyAccessToken } from './jwt';

export async function getCurrentUser(request: NextRequest) {
  const token = request.headers.get('authorization')?.replace('Bearer ', '');
  
  if (!token) {
    return null;
  }
  
  const decoded = verifyAccessToken(token);
  return decoded;
}
