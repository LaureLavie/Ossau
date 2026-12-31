import { auth } from '@/lib/server/auth';

const handle = (request: Request) => auth().handler(request);
export { handle as GET, handle as POST };
