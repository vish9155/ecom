import React from 'react'

export default function imageValidtion(e) {
   let files = e.target.files
   if (files.length == 1) {
      let pic = files[0]
      if (!(pic.type == "image/jpg" || pic.type == "image/gif" || pic.type == "image/png" || pic.type == "image/jpeg")) {
         return "Please upload valid file format Please upload type like... jpg,jpeg,png"
      }
      else if (pic.size > 1048576) {
         return "pic is so havey please upload image less than 1 Mb"
      }
      else {
         return ""
      }
   }
   else {
      let errMessage = []
      Array.from(e.target.files).forEach((pic, index) => {
         if (!(pic.type == "image/jpg" || pic.type == "image/gif" || pic.type == "image/png" || pic.type == "image/jpeg")) {
            return errMessage.push(`Invalid pic ${index + 1} format , Please upload valid file format  type like... jpg,jpeg,png`)
         }
         else if (pic.size > 1048576) {
            return errMessage.push(`pic ${index + 1} is so havey please upload image less than 1 Mb`)
         }
      })
    
      return errMessage.length ? errMessage.join() : ""
   }
}
