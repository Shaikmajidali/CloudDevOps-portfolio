import express from 'express'
import nodemailer from 'nodemailer'
const app=express();app.use(express.json({limit:'20kb'}))
const hits=new Map()
app.post('/api/contact',async(req,res)=>{
 const now=Date.now(),list=(hits.get(req.ip)||[]).filter(t=>now-t<6e5)
 if(list.length>=5)return res.status(429).json({message:'Too many messages. Try again in 10 minutes.'})
 hits.set(req.ip,[...list,now])
 const [name,email,subject,message]=['name','email','subject','message'].map(k=>String(req.body?.[k]??'').trim())
 if(!name||name.length>100||!/^\S+@\S+\.\S+$/.test(email)||!subject||subject.length>150||message.length<10||message.length>5000)return res.status(400).json({message:'Check each field. The message needs 10 to 5000 characters.'})
 const {SMTP_USER,SMTP_PASS}=process.env
 if(!SMTP_USER||!SMTP_PASS)return res.status(503).json({message:'The form is not set up yet. Please email me directly.'})
 try{await nodemailer.createTransport({service:'gmail',auth:{user:SMTP_USER,pass:SMTP_PASS}}).sendMail({from:SMTP_USER,to:SMTP_USER,replyTo:email,subject:`Portfolio: ${subject}`,text:`${name} <${email}>\n\n${message}`});res.json({message:'Your message was sent.'})}
 catch(e){console.error(e.message);res.status(502).json({message:'Sending failed. Please email me directly.'})}})
app.use(express.static('dist'))
app.listen(process.env.PORT||5000,()=>console.log('http://localhost:'+(process.env.PORT||5000)))
