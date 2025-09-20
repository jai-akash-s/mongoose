//mongoose  load from library
const mongoose=require('mongoose');
//Let's connect to mongoDB
mongoose.connect("mongodb://localhost:27017/testdb")
.then(async() => {
    const person = mongoose.model("person",{name:String,age:Number,department:String,city:String},"person");
//insert
    await person.create({name:"Akash",age:20,department:"AI&DS",city:"Coimbatore"});
    await person.create({name:"Ragul",age:26,department:"CSE",city:"Chennai"});
    await person.create({name:"vijay",age:42,department:"EEE",city:"Erode"});
    await person.create({name:"Ajith",age:26,department:"ECE",city:"Salem"});
    console.log("Four Person inserted");
    //Read
    const allpepole = await person.find();
    console.log("All People:",allpepole);
    //update
   await person.updateOne({name:"Ragul"},{age:30});
    console.log("Ragul age updated to 30.")
    //delete
    await person.deleteOne({name:"Ajith"});
    console.log("Varun deleted")
    
    //youngest one
    //eldest one
    //const youngest = await person.find().sort({ age: 1 }).limit(1);
    //console.log("youngest",youngest);

    const eldest = await person.find().sort({ age: -1 }).limit(1);
    console.log("Eldest:", eldest);
    await mongoose.disconnect()
})
.catch(err => console.error(err));