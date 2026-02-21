const mongoose=require('mongoose');
const employeSchema=mongoose.Schema({
   
    name:{
        type:String,
        require:true,

    },
    gender:{
        type:String,
        require:true,
    },
    department:{
        type:String,
        require:true,

    },
    salary:{
        type:Number,
        require:true,

    },
    startDate:{
        type:Date,
        require:true,

    },
    notes:{
        type:String,
        require:true,

    }
});

module.exports=mongoose.model('employee',employeSchema);