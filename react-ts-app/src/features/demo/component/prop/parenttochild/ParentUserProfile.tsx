 import logo from '../../../../../assets/logo.png';
import ChildUserProfile from './ChildUserProfile';
 const user = {
    name: { firstName: "Gk", lastName: "Demo" },
    address: { street: "123 Main St", city: "Anytown", zipCode: "12345", country: "USA" },
    contact: { email: "jane.doe@example.com", phoneNumber: "555-123-4567" },
    birthDate: new Date("1990-01-15"),
    profilePictureUrl: logo,
  };

  const ParentUserProfile = () =>{
    return(
        <ChildUserProfile {...user} />
    );
  };

  export default ParentUserProfile;