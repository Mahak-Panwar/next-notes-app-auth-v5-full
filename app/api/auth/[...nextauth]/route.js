// // app/api/auth/[...nextauth]/route.js
// import NextAuth from "next-auth";
// import CredentialsProvider from "next-auth/providers/credentials";
// import { connectToDB } from "/lib/db";
// import User from "/models/User";
// import { compare } from "bcryptjs";

// const handler = NextAuth({
//   providers: [
//     CredentialsProvider({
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
//         const isValid = await compare(password, user.password);
//         if (!isValid) return null;
//         return { id: user._id.toString(), email: user.email };
//       }
//     })
//   ],
//   session: { strategy: "jwt" },
//   pages: { signIn: "/login" },
//   callbacks: {
//     async jwt({ token, user }) {
//       if (user) {
//         token.id = user.id;
//         token.email = user.email;
//       }
//       return token;
//     },
//     async session({ session, token }) {
//       session.user = { id: token.id, email: token.email };
//       return session;
//     }
//   }
// });

// export { handler as GET, handler as POST };



// app/api/auth/[...nextauth]/route.js
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials) return null;
        const { email, password } = credentials;
        // Your DB logic here
        const user = { id: "123", email: "test@example.com" }; // dummy user
        return user;
      }
    })
  ],
  session: { strategy: "jwt" }
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };