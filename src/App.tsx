import { FormEvent, useEffect, useState } from "react";
import { Bell, Compass, Home, Languages, LogIn, LogOut, MessageCircle, Plus, Search, UserPlus, Users, X } from "lucide-react";
import { onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile, User } from "firebase/auth";
import { addDoc, collection, doc, onSnapshot, orderBy, query, serverTimestamp } from "firebase/firestore";
import { auth, db, firebaseReady } from "./firebase";

type Post = { id: string; authorId: string; authorName: string; text: string; createdAt?: any; likesCount?: number };
type Comment = { id: string; authorName: string; text: string };
export default function App() {
  const [bn, setBn] = useState(false);
  const [tab, setTab] = useState("Home");
  const [user, setUser] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [likes, setLikes] = useState<Record<string, number>>({});
  const [myLikes, setMyLikes] = useState<Record<string, boolean>>({});
  const [draft, setDraft] = useState("");
  const [commentDraft, setCommentDraft] = useState<Record<string,string>>({});
  const [comments, setComments] = useState<Record<string,Comment[]>>({});
  const [openComments, setOpenComments] = useState<Record<string,boolean>>({});
  const [authMode, setAuthMode] = useState<"login"|"signup">("signup");
  const [authOpen, setAuthOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const t = (en: string, bnText: string) => bn ? bnText : en;

  useEffect(() => {
    if (!auth) return;
    return onAuthStateChanged(auth, setUser);
  }, []);

  useEffect(() => {
    if (!db) return;
    const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));
    return onSnapshot(q, snap => setPosts(snap.docs.map(d => ({ id:d.id, ...d.data() } as Post))), e => setError(e.message));
  }, []);

  useEffect(() => {
    if (!db) return;
    const stops = posts.map(post => onSnapshot(collection(db!, "posts", post.id, "likes"), snap => {
      setLikes(old => ({...old, [post.id]:snap.size}));
      if (user) setMyLikes(old => ({...old, [post.id]:snap.docs.some(d => d.id === user.uid)}));
    }));
    return () => stops.forEach(stop => stop());
  }, [posts, user]);

  useEffect(() => {
    if (!db) return;
    const stops = posts.filter(p => openComments[p.id]).map(post =>
      onSnapshot(query(collection(db!, "posts", post.id, "comments"), orderBy("createdAt","asc")), snap =>
        setComments(old => ({...old,[post.id]:snap.docs.map(d=>({id:d.id,...d.data()} as Comment))}))
      )
    );
    return () => stops.forEach(stop => stop());
  }, [posts, openComments]);

  async function submitAuth(e: FormEvent) {
    e.preventDefault(); setBusy(true); setError("");
    try {
      if (!auth) throw new Error("Firebase is not configured yet. Add your Web App config first.");
      if (authMode === "signup") {
        if (!displayName.trim()) throw new Error("Enter your name.");
        const cred = await createUserWithEmailAndPassword(auth,email,password);
        await updateProfile(cred.user,{displayName:displayName.trim()});
        if (db) await addDoc(collection(db,"_accountSetup"), {uid:cred.user.uid, createdAt:serverTimestamp()}).catch(()=>{});
      } else await signInWithEmailAndPassword(auth,email,password);
      setAuthOpen(false); setPassword("");
    } catch (e:any) { setError(e.message || "Could not sign in."); }
    finally { setBusy(false); }
  }

  async function publish() {
    if (!user || !db || !draft.trim()) return;
    setBusy(true); setError("");
    try {
      await addDoc(collection(db,"posts"),{authorId:user.uid,authorName:user.displayName || user.email || "Member",text:draft.trim(),createdAt:serverTimestamp()});
      setDraft("");
    } catch(e:any) { setError(e.message || "Post could not be saved."); }
    finally { setBusy(false); }
  }

  async function toggleLike(post:Post) {
    if (!user || !db) { setAuthOpen(true); return; }
    const ref=doc(db,"posts",post.id,"likes",user.uid);
    try {
      const { getDoc, setDoc, deleteDoc } = await import("firebase/firestore");
      const existing=await getDoc(ref);
      if(existing.exists()) await deleteDoc(ref);
      else await setDoc(ref,{uid:user.uid,createdAt:serverTimestamp()});
    } catch(e:any) { setError(e.message || "Like failed."); }
  }

  async function addComment(post:Post) {
    if (!user || !db) { setAuthOpen(true); return; }
    const value=(commentDraft[post.id]||"").trim(); if(!value)return;
    try {
      await addDoc(collection(db,"posts",post.id,"comments"),{authorId:user.uid,authorName:user.displayName || user.email || "Member",text:value,createdAt:serverTimestamp()});
      setCommentDraft(old=>({...old,[post.id]:""}));
    } catch(e:any) { setError(e.message || "Comment failed."); }
  }

  const nav=[{name:"Home",label:t("Home","হোম"),icon:Home},{name:"Explore",label:t("Explore","এক্সপ্লোর"),icon:Compass},{name:"Messages",label:t("Messages","মেসেজ"),icon:MessageCircle},{name:"Community",label:t("Community","কমিউনিটি"),icon:Users},{name:"Notifications",label:t("Notifications","নোটিফিকেশন"),icon:Bell}];
  return <div className="app">
    <header><a className="brand"><b>X</b> Connect<span>X</span></a><div className="search"><Search size={17}/><input aria-label="Search" placeholder={t("Search ConnectX","ConnectX-এ খুঁজুন")}/></div><div className="top-actions"><button onClick={()=>setBn(!bn)}><Languages size={17}/>{bn?"বাংলা":"EN"}</button>{user?<><span className="signed-user">{user.displayName || user.email}</span><button onClick={()=>auth&&signOut(auth)}><LogOut size={17}/>{t("Logout","লগআউট")}</button></>:<button onClick={()=>{setAuthMode("login");setAuthOpen(true)}}><LogIn size={17}/>{t("Sign in","লগইন")}</button>}</div></header>
    <div className="layout"><aside><nav>{nav.map(({name,label,icon:Icon})=><button key={name} className={tab===name?"nav-item active":"nav-item"} onClick={()=>setTab(name)}><Icon size={18}/>{label}</button>)}</nav><button className="side-create" onClick={()=>user?document.getElementById("post-box")?.focus():setAuthOpen(true)}><Plus size={18}/>{t("Create post","পোস্ট তৈরি")}</button><p className="tag">✦ Connect beyond limits.</p></aside>
      <main><section className="hero"><small>YOUR COMMUNITY, YOUR SPACE</small><h1>{t("Make meaningful","অর্থপূর্ণ")} <em>{t("connections.","সম্পর্ক গড়ো।")}</em></h1><p>{t("Share moments, ideas and stories with your people.","নিজের মানুষের সঙ্গে মুহূর্ত, ভাবনা ও গল্প ভাগ করো।")}</p></section>
      <section className="composer"><textarea id="post-box" aria-label={t("Write a public post","পাবলিক পোস্ট লিখুন")} value={draft} onChange={e=>setDraft(e.target.value)} placeholder={user?t("What's happening?","কী ভাবছো?"):t("Sign in to share a post","পোস্ট করতে লগইন করুন")} /><div className="composer-bottom"><span>{t("Public post","সবার জন্য পোস্ট")}</span><button className="primary" disabled={busy||!draft.trim()} onClick={publish}><Plus size={17}/>{t("Publish","প্রকাশ করো")}</button></div></section>
      <div className="section-title"><h2>{t(tab,tab==="Home"?"হোম":tab)}</h2><small>{t("Latest public posts","সর্বশেষ পাবলিক পোস্ট")}</small></div>
      {!firebaseReady&&<div className="notice">{t("Preview only: configure Firebase to enable real accounts and cloud posts.","Preview: আসল Account ও Post চালু করতে Firebase Config যোগ করো।")}</div>}
      {error&&<div className="error">{error}</div>}
      {firebaseReady&&posts.length===0&&<div className="notice">{t("No posts yet. Be the first to share something!","এখনো কোনো পোস্ট নেই। প্রথম পোস্টটি তুমি করো!")}</div>}
      {posts.map(post=><article className="post" key={post.id}><div className="user"><div className="avatar">{(post.authorName||"C").slice(0,1).toUpperCase()}</div><div><b>{post.authorName}</b><small>{t("Public post","পাবলিক পোস্ট")}</small></div></div><p className="post-text">{post.text}</p><div className="post-actions"><button className={myLikes[post.id]?"liked":""} onClick={()=>toggleLike(post)}>♥ {likes[post.id]||0} {t("Like","লাইক")}</button><button onClick={()=>setOpenComments(v=>({...v,[post.id]:!v[post.id]}))}><MessageCircle size={16}/> {t("Comments","মন্তব্য")}</button></div>
      {openComments[post.id]&&<div className="comments">{(comments[post.id]||[]).map(c=><p key={c.id}><b>{c.authorName}</b> {c.text}</p>)}<div className="comment-form"><input aria-label={t("Write a comment","মন্তব্য লিখুন")} value={commentDraft[post.id]||""} onChange={e=>setCommentDraft(v=>({...v,[post.id]:e.target.value}))} placeholder={t("Write a comment...","মন্তব্য লিখুন...")}/><button onClick={()=>addComment(post)}>{t("Send","পাঠান")}</button></div></div>}</article>)}
      </main><aside className="right"><article><small>TRENDING</small><h3>#ConnectX</h3><p>#CommunityFirst</p><p>#StayConnected</p></article></aside></div>
    <footer>© 2026 ConnectX · Built for connection</footer>
    {authOpen&&<div className="modal-backdrop"><form className="auth-modal" onSubmit={submitAuth}><button type="button" className="close" aria-label="Close" onClick={()=>setAuthOpen(false)}><X/></button><div className="modal-mark">X</div><h2>{authMode==="signup"?t("Join ConnectX","ConnectX-এ যোগ দিন"):t("Welcome back","আবার স্বাগতম")}</h2><p>{t("Connect with your community.","নিজের কমিউনিটির সঙ্গে যুক্ত হও।")}</p>{authMode==="signup"&&<label>{t("Your name","তোমার নাম")}<input required value={displayName} onChange={e=>setDisplayName(e.target.value)} autoComplete="name"/></label>}<label>Email<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email"/></label><label>{t("Password","পাসওয়ার্ড")}<input required type="password" minLength={6} value={password} onChange={e=>setPassword(e.target.value)} autoComplete={authMode==="signup"?"new-password":"current-password"}/></label>{error&&<div className="error">{error}</div>}<button className="primary full" disabled={busy}>{busy?t("Please wait...","অপেক্ষা করো..."):authMode==="signup"?t("Create account","অ্যাকাউন্ট তৈরি"):t("Sign in","লগইন")}</button><button type="button" className="switch-mode" onClick={()=>{setError("");setAuthMode(authMode==="signup"?"login":"signup")}}>{authMode==="signup"?t("Already have an account? Sign in","অ্যাকাউন্ট আছে? লগইন করো"):t("New here? Create an account","নতুন? অ্যাকাউন্ট তৈরি করো")}</button></form></div>}
  </div>;
}
