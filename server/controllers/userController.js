const User = require("../models/userModel");

//get status
exports.getStats = async(req, res)=>{
    try{
        const total =await User.countDocuments();
        const active = await User.countDocuments({status:"Active"});
        const inactive = await User.countDocuments({status:"Inactive"});

        res.json({total, active, inactive});

    }catch(error){
        res
        .status(500)
        .json({message:"Error fetch statistics",error:error.message

        });
    }
};  


//search users
exports.searchUsers= async(req, res) =>{
    try{
        const query =req.params.query;
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page-1) * limit;

        const searchQuery ={
            $or:[
                { name: {$regex: query, $options:"i"}},
                { emial : {$regex: query, $options:"i"}},
                { phone : {$regex: query, $options:"i"}},
                { status: {$regex: query, $options:"i"}},
            ],
        };

        const users = await User.find(searchQuery)
        .sort({createdAt: -1})
        .skip(skip)
        .limit(limit);

        const total = await User.countDocuments(searchQuery);

        res.json({
            users,
            currentPage:page,
            totalPages: Math.ceil(total/limit),
            totalUsers : total,
        });

    }catch(error){
        res
        .status(500)
        .json({message:"Error fetch statistics",error:error.message });


    }
}; 

//get all users
exports.getAllUsers= async(req,res)=>{
    try{
        const query =req.params.query;
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page-1) * limit;


        const users = await User.find()
        .sort({createdAt: -1})
        .skip(skip)
        .limit(limit);

        const total = await User.countDocuments();

        res.json({
            users,
            currentPage:page,
            totalPages: Math.ceil(total/limit),
            totalUsers : total,
        });

         }catch(error){
        res
        .status(500)
        .json({message:"Error fetch statistics",error:error.message });
    }
};

//get single user
 exports.getUserById= async (req, res) =>{
    try{
        const user = await User.findById(req.params.id);
        if(!user) return res.status(404).json({message: "user not found"});
        res.json(user);
         }catch(error){
        res
        .status(500)
        .json({message:"Error fetch statistics",error:error.message });
    }
}; 




    
 