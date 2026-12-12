import { randomBytes } from "crypto";

const genInviteCode = () => {
  
    // GENERATE 16 BYTES = 128 BITS
    // CONVERTING TO HEX ( GROUP OF 4 BITS ) WILL GIVE US 32 CHARACTERS
    // GENERATES 32HEX CHARACTER INVITE CODE
    const inviteCode = randomBytes(16).toString("hex").toUpperCase();
    
    return inviteCode;

}

export default genInviteCode
