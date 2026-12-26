export interface ClientRecord {
  id: string;
  organizationName: string;
  orgType: "hospital" | "carrier";
  contactName: string;
  contactEmail: string;
  createdAt: string;
}

/** Someone other than the primary contact who can sign in for a client. */
export interface ClientUser {
  name: string;
  email: string;
  createdAt: string;
}

export interface ClientWithUsers extends ClientRecord {
  users: ClientUser[];
}
