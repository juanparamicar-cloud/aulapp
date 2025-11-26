import mongoose from "mongoose";

    const AdminSchema = new mongoose.Schema({
        correo:String,
        password:String
    });

    const Admin = mongoose.model("administradores", AdminSchema);
    export default Admin ;
