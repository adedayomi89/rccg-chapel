// Android app only (Capacitor). Registers the phone for notifications and passes its token to the site code (app.js).
// Does nothing on the website or on Windows.
(()=>{const C=window.Capacitor;if(!(C&&C.isNativePlatform&&C.isNativePlatform()))return;
 const P=()=>C.Plugins&&C.Plugins.PushNotifications,p=P();if(!p)return;
 const np=window.__np={
  async state(){try{const r=await p.checkPermissions();if(r.receive==="denied")return"blocked";return r.receive==="granted"&&localStorage.getItem("fcm")?"on":"off"}catch{return"hidden"}},
  async toggle(){const s=await np.state();
   if(s==="on"){try{if(p.unregister)await p.unregister()}catch{}localStorage.removeItem("fcm");return"off"}
   if(s==="blocked")return"blocked";
   const r=await p.requestPermissions();if(r.receive!=="granted")return"denied";await p.register();return"asked"}};
 p.addListener("registration",async t=>{try{if(window.__saveToken)await window.__saveToken(t.value);localStorage.setItem("fcm",t.value);if(np.onChange)np.onChange("on")}catch(e){if(np.onChange)np.onChange("error",e&&e.message?e.message:String(e))}});
 p.addListener("registrationError",e=>{if(np.onChange)np.onChange("error","Google notification service: "+((e&&e.error)||"registration failed"))});
 p.addListener("pushNotificationReceived",n=>{if(window.__np_toast)window.__np_toast(n)});
 p.addListener("pushNotificationActionPerformed",a=>{const u=a.notification&&a.notification.data&&a.notification.data.url;if(u)location.hash=u.replace(/^\.\//,"")});
 if(p.createChannel)p.createChannel({id:"announcements",name:"Announcements",description:"Church announcements and events",importance:4,visibility:1,vibration:true}).catch(()=>{});
 setTimeout(async()=>{if(await np.state()==="on")p.register().catch(()=>{})},3000); // refresh the token on each launch
})();
