import { useSession, signIn, signOut } from "next-auth/react"

export default function LoginComponent() {
    const { data: session } = useSession()
    if (session) {
        return (
            <div className="bg-white shadow-lg rounded-2xl p-10 max-w-sm w-full text-center border border-gray-100 mx-auto">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Welcome Back!</h3>
                <p className="text-gray-500 mb-6">Signed in as <span className="font-semibold text-gray-700">{session.user.email}</span></p>
                <button className="w-full bg-red-50 text-red-600 hover:bg-red-100 transition-colors font-semibold py-3 px-4 rounded-xl" onClick={() => signOut()}>Sign out</button>
            </div>
        )
    }
    return (
        <div className="bg-white shadow-lg rounded-2xl p-10 max-w-sm w-full text-center border border-gray-100 mx-auto">
            <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Almost There</h3>
            <p className="text-gray-500 mb-6">You are not signed in yet.</p>
            <div className="flex flex-col gap-3">
               <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white transition-colors font-semibold py-3 px-4 rounded-xl shadow-sm" onClick={() => signIn("google")}>
                 Sign in with Google
               </button>
               <button className="w-full bg-gray-900 hover:bg-gray-800 text-white transition-colors font-semibold py-3 px-4 rounded-xl shadow-sm" onClick={() => signIn("github")}>
                 Sign in with GitHub
               </button>
            </div>
        </div>
    )
}
