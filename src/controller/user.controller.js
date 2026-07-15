import User from '../schema/user.schema.js'

// ======= get
export async function findAll(req,res) {
    try {
        const user = await User.find()
        return res.status(201).json(user)
    } catch (error) {
        console.log('ERROR IS ON FINDALL.  ',error)
    }
}

export async function findID (req,res) {
    try {
        const user = await User.findById(req.params.id)
        if(!user){
            return res.status(409).json({
                message:'Page not found'
            })
        }
        return res.status(200).json(user);
    } catch (error) {
        console.log('Error is on FindID')
    }
}

//=======post
export async function  createUser (req,res) {
    try{
        const {username,phone} = req.body;
        const existUsername = await User.findOne({username})
        if(existUsername){
            return res.status(409).json({
                message:'Users alrady exist username'
            })
        }
        const existPhone = await User.findOne({phone})
        
        if(existPhone){
            return res.status(409).json({
                message:'Number alrady exsist'
            })
        }
        const user = await User.create(req.body);
        return res.status(201).json(user)
    }catch (error) {
        console.log(`Error is on Create users`,error);
    }
}

export async function userUpdate(req,res) {
    try{
        const user = await User.findByIdAndUpdate(req.params.id, req.body,{new:true} )
        return res.status(201).json({meesage:'success'});
    }catch (error){
        console.log('Error is on userUpdate')
    }
}

export async function userDelete(req,res) {
    try {
        const user= await User.findByIdAndDelete(req.params.id)
        return res.status(201).json(user)
    } catch (error) {
        console.log('Error is on delete', error)
    }
}
