import { createUser } from '../lib/db';

try {
    createUser('msloser', 'Marek Šloser', 'admin', 'marek@example.com', '1234');
    console.log('✓ User created successfully');
} catch (error) {
    console.error('Error:', error);
}