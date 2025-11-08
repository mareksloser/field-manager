import bcrypt from "bcrypt";

const pin = process.argv[2];
const saltRounds = 10;

bcrypt.hash(pin, saltRounds, (err, hash) => {
    if (err) {
        console.error('Error:', err);
        return;
    }
    console.log(`PIN: ${pin}`);
    console.log(`Hash: ${hash}`);
});