
interface Name {
  firstName: string;
  lastName: string;
}

// Sub-interface for address details
interface Address {
  street: string;
  city: string;
  zipCode: string;
  country: string;
}

// Sub-interface for contact details
interface ContactInfo {
  email: string;
  phoneNumber: string;
}

// Interface for user profile props, using sub-interfaces
interface UserProfileProps {
  name: Name;
  address: Address;
  contact: ContactInfo;
  birthDate: Date;
  profilePictureUrl?: string;
}

const ChildUserProfile =  ({
  name,
  address,
  contact,
  birthDate,
  profilePictureUrl
}: UserProfileProps) => {
  return (
    <div>
      <h2>{name.firstName} {name.lastName}</h2>
      <p>Email: {contact.email}</p>
      <p>Address: {address.street}, {address.city}, {address.zipCode}, {address.country}</p>
      <p>Phone: {contact.phoneNumber}</p>
      <p>Birth Date: {birthDate.toLocaleDateString()}</p>
      {profilePictureUrl && <img src={profilePictureUrl} alt={`${name.firstName} ${name.lastName}`} />}
    </div>
  );
};

export default ChildUserProfile;