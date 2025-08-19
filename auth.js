// import NextAuth from "next-auth";
// import Credentials from "next-auth/providers/credentials";
// import { connectToDB } from "./lib/db";
// import User from "./models/User";
// import { compare } from "bcryptjs";

// export const { handlers, auth, signIn, signOut } = NextAuth({
//   providers: [
//     Credentials({
//       name: "Credentials",
//       credentials: {
//         email: { label: "Email", type: "text" },
//         password: { label: "Password", type: "password" }
//       },
//       async authorize(credentials) {
//         if (!credentials) return null;
//         const { email, password } = credentials;
//         await connectToDB();
//         const user = await User.findOne({ email });
//         if (!user) return null;
//         const ok = await compare(password, user.password);
//         if (!ok) return null;
//         return { id: String(user._id), email: user.email };
//       }
//     })
//   ],
//   session: { strategy: "jwt" },
//   pages: { signIn: "/login" },
//   callbacks: {
//     jwt({ token, user }) {
//       if (user) {
//         token.id = user.id || user._id || token.id;
//         token.email = user.email;
//       }
//       return token;
//     },
//     session({ session, token }) {
//       if (token?.id) session.user = { id: token.id, email: token.email };
//       return session;
//     }
//   }
// });
