const validateUpdateData = (data) => {
    const allowedFields = ["firstName", "lastName", "age", "gender", "photoUrl", "about", "skills"];
    const isUpdateAllowed =Object.keys(data).every(field => allowedFields.includes(field));
    return isUpdateAllowed;
}

export default validateUpdateData;