'use server'
import { connectdb } from "@/lib/db";
import Contact from "@/model/contact";
import { revalidatePath, revalidateTag, unstable_cache } from "next/cache";



export async function createConnect (formData) {
      try {
         await connectdb()
         const name  = formData.get('name') 
         const email  = formData.get('email') 
         const subject  = formData.get('subject') 
         const message  = formData.get('message') 
      

         if(!name || !email || !subject || !message){
            return {
                success : false,
                message: "All fields are required"
            }
         }

         const contact = await Contact.create({
           name : name.trim(),
           email : email.toLowerCase(),
           subject : subject.trim(),
           message : message.trim(),
         })

         return{
            success: true,
            message:"Contact created success fully",
            contactid : contact._id.toString()
         }

      } catch (error) {
        return {
            success : false,
            message: "Something went wrong please try again"
        }
      }
}


export async function getContacts() {
   try {
       await connectdb()
       const contacts = await Contact.find({}).sort({createdAt : -1}).lean()
       return contacts.map((contact)=>({
          ...contact,
         _id: contact._id.toString(),
      id: contact._id.toString(),
      createdAt: contact.createdAt.toISOString(),
      updatedAt: contact.updatedAt.toISOString(),
       }))
      
   } catch (error) {
       console.log("error fetching contact", error)
       return [];
   }
}


export async function updateContact(contactid,status) {
   try {
      await connectdb()
      await Contact.findByIdAndUpdate(contactid,{status})
      revalidateTag('contact_stats')
      return {status:true,message : "updated success fully"}
   } catch (error) {
       console.log(error)
       return {status:false,message : "updated failed"}
   }
}


export async function getContactStats(){
   const getCachedStats = unstable_cache(async () => {
      await connectdb()
      const total = await Contact.countDocuments()
      const newcount = await Contact.countDocuments({status:'new'})
      const readCount = await Contact.countDocuments({status:'read'})
      const repliedCount = await Contact.countDocuments({status:'replied'})

      return {total,newcount,readCount,repliedCount}
   }
      ,
      ['contact_stats'],
      {tags:['contact_stats']}
)

   return getCachedStats()
}

