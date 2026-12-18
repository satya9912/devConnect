import validator from "validator";
const validateSignupData = (data) => {
    const { firstName, lastName, email, password, age, photoUrl, about, skills } = data;
    
      if(!firstName || firstName.length > 50 || !lastName || lastName.length > 50){
        throw new Error('name is not valid');
      }

      const isEmailValid = validator.isEmail(email);

      if(!isEmailValid){
        throw new Error('email is not valid');
      }

      const isPasswordvalid = validator.isStrongPassword(password)

      if(!isPasswordvalid){
        throw new Error('password is not strong');
      }
}

export default validateSignupData;
