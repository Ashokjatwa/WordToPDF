
const express=require ("express")
const multer=require ("multer");
const cors=require ("cors");
const docxtoPDF= require("docx-pdf")
const path=require("path");
const app=express();
const port=4001
app.use(cors());
//sitting up the file storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads')
  },
  filename: function (req, file, cb) {
   
    cb(null, file.originalname)
  }
})

const upload = multer({ storage: storage })
app.post('/convertFile', upload.single('file'), (req, res, next)=> {
  try {
    if(!req.file){
      return res.status(400).json({message: "please upload file"})
    }
    //defining output file path
    let outputPath= path.join(__dirname, "files", `${req.file.originalname}.pdf`)
docxtoPDF(req.file.path,outputPath,(err,result)=>{
  if(err){
    console.log(err);
    return res.status(500).json({error:"error converting docs to pdf"})
  }
  res.download(outputPath,()=>{
    console.log("file downloded");
  })

});
  } catch (error) {
    console.log(error);
    res.status(500).json({error: "internal server error"})
  }
})
app.get("/", (req, res)=>{
    res.send("my name is ashok");
})
app.listen(port, ()=>{
    console.log(`app is listen on port ${port}`)
})