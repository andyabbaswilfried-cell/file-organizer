const fs = require("fs")
const path = require("path")
const readline = require("readline")
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
const image_files = [".jpg", "jpeg", ".PNG", ".webp"]
const text_files = [".txt", ".pdf"]
const audio_files = [".mp3", ".mp4"]


function organizer() {
    rl.question("Give me directory plz ", directoryPath)
}
// organizer()
// const cd = __dirname;
// console.log(cd);
// const files = fs.readdirSync(cd)

const directoryPath = (option) => {
    const files = fs.readdirSync(option)
    createImgDirectory(option,files)
    createDocDirectory(option,files)
    createAudioDirectory(option,files)
    console.log("tout est fait satisfait")
    rl.close()
}



function createImgDirectory(option,files) {
    let filextsion;
    const make_img_dir = path.join(option, "images")
    if (!fs.existsSync(make_img_dir)) {
        fs.mkdirSync(make_img_dir)
        
    }

    files.forEach(file => {
        filextsion = path.extname(file)
        if (image_files.includes(filextsion)) {
            const oldPath= path.join(option,file)
            const newPath= path.join(make_img_dir,file)
           fs.renameSync(oldPath,newPath)
        }
    })
}
function createDocDirectory(option,files) {
    let filextsion;
    const make_doc_dir = path.join(option, "documents")
    if (!fs.existsSync(make_doc_dir)) {
        fs.mkdirSync(make_doc_dir)
        console.log("success in doc")
        
    }

    files.forEach(file => {
        filextsion = path.extname(file)
        if (text_files.includes(filextsion)) {
            const oldPath= path.join(option,file)
            const newPath= path.join(make_doc_dir,file)
           fs.renameSync(oldPath,newPath)
            console.log("success in moving in doc")
        }
    })
}




function createAudioDirectory(option,files) {
    let filextsion;
    const make_audio_dir = path.join(option, "videos")
    if (!fs.existsSync(make_audio_dir)) {
        fs.mkdirSync(make_audio_dir)
        console.log("success in creating video file")
        
    }

    files.forEach(file => {
        filextsion = path.extname(file)
        if (audio_files.includes(filextsion)) {
            const oldPath= path.join(option,file)
            const newPath= path.join(make_audio_dir,file)
           fs.renameSync(oldPath,newPath)
           console.log("success in moving video file")
        }
    })
}
// console.log(files)

// // list of file extension
// image_files = [".jpg", "jpeg", ".png", ".webp"]
// text_files = [".txt", ".pdf"]

// files.forEach(file => {
//     filextsion = path.extname(file)
//     if (image_files.includes(filextsion)) {
//         fs.rename(file, path.join(imageFolder, file), (err) => {
//             if (err) {
//                 console.error("problème", err)
//             } else {
//                 console.log("you're the best")
//             }
//         })
//     }
// })

// c:/Users/andya/Documents/perso/project node js/file organizer

// const imageFolder ="C:/Users/andya/Documents/perso/project node js/file organizer/img"
// const textFolder="C:\Users\andya\Documents\perso\project node js\test\textFolder"

// let filextsion

// files.forEach(file=>{
//     filextsion = path.extname(file)
//     if  (image_files.includes(filextsion)){
//         fs.rename(file,path.join(imageFolder,file),(err)=>{
//             if (err){
//                 console.error("problème",err)
//             }else{
//                 console.log("you're the best")
//             }
//         })
//     }
// })

organizer()