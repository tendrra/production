/* eslint-disable @next/next/no-img-element */
"use client";
import { motion } from "framer-motion";

// Define a type for your logo data for better organization
interface TechLogo {
  id: string;
  name: string;
  src: string;
  alt: string;
  widthClass?: string; // Optional specific width class if needed
}

export const techStackLogos: TechLogo[] = [
  {
    id: "nextjs",
    name: "Next.js",
    src: "https://img.stackshare.io/service/101756/default_4f2991cba3ec7fdd1cc87de69f4868157b0f2001.png", // Your existing Next.js like logo
    alt: "Next.js Logo",
  },
  {
    id: "react",
    name: "React",
    src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKMAAACUCAMAAADIzWmnAAAAkFBMVEUcHBw+z442vIAro205w4UuqXI3v4I6xocys3k0uH0xsHcvrHQpnWk9zIwaABFA1pMwjmMnlmQcGRskjV4bFBgcKB4dJSAhhFclcE4aBRIdIR0bDxYdLSEhaEgZAAsldFA1onEzlmkhPTApZkoqg1smWUIhNSxB35gfLCYZAAMkUDsjRTUnX0UtfFgfelEhSTashTY4AAAE90lEQVR4nO2a2XLaMBRAkTdhO7ZBdYmFG3YoEGj+/+9qWV4kL+AEMdwHnad2Jg9n7qYr4dFIo9FoNBqNRqPRaDQajeZ7xDQlr3a4DQkP2z2hr9a4RTxfRX//Bpf41SL9ELqOUEZwSV+t0ku6QznRCmwgwy0qcEdA+yad4ahwNOYwHeOjXyrCdVxXilAdT0mtCNQx3QuKMB3jjYGAOxJqR8AdyWIiKSIHniP9QDJ4Bs2Rni3ojvHRiYA7ErpqKoJzpJOWIjTHxbZlCM0x/Wz2CzhHcnQ7FGE5ntr9kvMbjmN47VYE5Jhug25FOI7xH6dHEYxjnLo9mQbjSEjH8AbmSJe9hlAcw/MNRfQHgmN66O2XjAiCI5nb/cUIxHGxvqUIwnGxvakIwZHu8U1FFP0mOXFG/a+S+v/Pe/ONj/3Du3D8qEiSZMm5Xv9dd4wJZ71e7y5PevMlYc+yIzj+en//xZlOp29vb6Zp2rbt+/547Lqu4TgWxjgIEB5fTs8IZby7p5g7vnPNKZdklmYm6XnM0mCWuSaKdk94Tw17l52mY6k4LRXtTJE7MsUilEGiPN3p5r4idxQVy2TnikYdxswRBTPFkYwP9/pFqsem4rjMdO4Y5I7RZKHWMb09vGvHZhRZpjNH1y2r0SrCiJBLlbbN4n6/NB2ndVd7vKtZGFljB5g7WhuVyab7QYoomoqZrqLocUUhjLkjPiv8OSeVX0LvOMr9kreL4FgrIvylLo7xzBsWxtxxKoydIoq8YcqOKcsRGep+zSGLu+dLy7Ee3sX0rhumimO0PqlSHNFkoGHuKGXa58O75cj/Wl3L0MuA4S07Sv0iOYph3Ckbj2RuDc10xltjePNqLMpRCmO0UleNdzbvHkeuKDV1tfRwRydWlul4c2etbTsWmb7d1MGXuo2i9dPBXceqGG1baGr5qEbRUuH4psMOwRJTDmPp6PJqLLYy1i+hOsVReOPhpDOOLUXpjOGpjrxQ5TZB+14au7HrbaccPB2pNj6Vbo7pfvh0LBzFavS6whicVWaavZJ1Pnz3YbY6ZtxaHKNErSK7xnwn2WbH4BEUWcdEa6XFmPOtIW6KYfQ7whgg+wm/PZDj4LUnr8dWx9SDhynizTO+UyKnxAiiYfj1MVheEeqrFrtWo73qYixYzC7lQ8gdpqZpiuuEK248rBqvT/tujqQ0HMLp3e7omNoxWqm9Cv6EcGdLYayug0Wm3cXLFTNH4Rysw1ic1Mj5AvBdX/jP7mjq6owB8ekhXTYd61s1Rjt1d6wHCK923zGI0Yq8vhhHTUf5jcc/wviAM+S5rjtGuA5+QijGEXP0uaIvDZ7MESlfdn5K4ei1zphgB+a77MzRbp4xrBrRCs6HaGHiN+c3cwycOYx+YYSJ1xVGC8L5UtJy5INH5WX6YZijeA7mTR1MAGwSNaWjtPGYsD5szxwb64SFXSjDu4BuPXmdyPpF8WX6YQpHYfDgq+Ifih6GfozlasRrGMuOAN3KjthW9xKqivQyFlNtOU+5TD9G5uh51Y+DlgPictAgd6wGD74CVByl+7GguFL/+KSAdO9WjpYN63wpyRyrpnYhLTsC6dktw4gh9gsj/SrjaMG4THcQf7qF4vTVKr2QGR+Ojn8Ad75UxEuDKRqfYK6Bbcho6WJs74H2S0E43xxS2IpZKOMY5OzWaDQajUaj0Wg0Go1GA5r/IAN7FQwjZUwAAAAASUVORK5CYII=", // Your Base64 React logo
    alt: "React Logo",
  },
  {
    id: "openai",
    name: "OpenAI",
    src: "https://raw.githubusercontent.com/hdpngworld/HPW/main/uploads/650961a6aadb5-ai.png", // Your existing OpenAI logo
    alt: "OpenAI Logo",
  },
  {
    id: "gemini",
    name: "Google Gemini",
    src: "https://brandlogo.org/wp-content/uploads/2024/06/Gemini-Icon-300x300.png.webp", // Your existing Gemini logo
    alt: "Google Gemini Logo",
  },
  {
    id: "gcloud",
    name: "Google Cloud",
    src: "https://images.icon-icons.com/2642/PNG/512/google_cloud_logo_icon_159333.png", // Your existing Google Cloud logo
    alt: "Google Cloud Platform Logo",
  },
  {
    id: "supabase",
    name: "Supabase",
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSV9uzErWz9EXqZDxZ5lP9aYpMz8eK6rr5X3w&s", // Your existing Supabase logo
    alt: "Supabase Logo",
  },
  {
    id: "vercel",
    name: "Vercel",
    src: "https://assets.vercel.com/image/upload/v1588805858/repositories/vercel/logo.png",
    alt: "Vercel Logo",
  },
  {
    id: "tailwindcss",
    name: "Tailwind CSS",
    src: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg",
    alt: "Tailwind CSS Logo",
  },
  {
    id: "shadcnui",
    name: "Shadcn/ui",
  
    src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAALQAAAC0CAMAAAAKE/YAAAAAb1BMVEUAAAD///8XFxfGxsbJycm5ubkgICAYGBjMzMwqKiqkpKShoaHZ2dkcHBzW1tYtLS0PDw/19fU8PDwICAgkJCS/v7/n5+cxMTE3NzcSEhKEhISYmJjh4eE9PT3r6+uLi4tVVVVoaGiwsLBRUVFdXV34CXnyAAACxUlEQVR4nO2bbXObQAyEfeAXcDDFPYcE26VNmv//Gxu7IYgZt3PIw4nN7POdyUaj22MlvFgQQgghhBBCCCGEEEIIIYQQQr4ojbWA0VQ/W1f88tYyRpGn7sIRSbVfXjW79mCtJJw8cx+8WUsJZpd2mt2LtZZQ1stPzftnazGB5H2d3WtlrSaMKus1nxNrNWHkfW+4FYjmSmjOdtZqwjgIzY8gdV6LM/i4tlYTxk72BkidpdetQPrZI3qd0IzidYnojQzkDA68bmOtJowDoNclos4lSD+je10B0s+IXieylUtBzqDIVi4FqbP0uhVIneU7fwFS50G2AvENWecSxJ+l1zFbTccgW4H0cw7odZDZCnCO1HCOFAXEbLXhHCkOiF4HmK02ojeWIGdQel0K8r6B6HWNbo7UJI3dhlyXrZpjua+3T1MK+w9e1jm8n7fXB2obo9Flq+Th45HTlNr+hXKO1Gl2mcG+Wc6RluH9vHWGonXZqnron4rfHrodve/rbHAQddkqEXUuv0+p7xbKHb2oc/xPVXTZKhGai+hXi3KOJHqjjt4buh19Jep8/jalvlvospX0uiJ6nZVzJHkG49dZla0GXhfdN5Q7eqHZ2Os07xuuiN4bumzlTb1Ot6MfvG+AeF0zG68bsaOXXhf97kb0unuzlYXX6Xb08/G68Gwlve78Y0p9t9Dt6KXXtfG9TjdHmk22GrGjn43XKeZIl/8UMFu1ttkquJ9nlK1Uc6QiutdBZqv750jR7+5KZiuQOdLiqPI60znSwu8VXmebrd7v4b43VHOk+NnqQtGdQZBsdeU3ltf9xR/b9z/+CuJ1Hf7w9vIcvs4xzVY6bLOVEuHqZ5szOJ6mNPY6DcnnVWTkdRqaujuDVp8XKOiyt53XaXiqrd437iE5ZdkJ5GsxQQXy43tCCCGEEEIIIYQQQgghhBBCCCFfnT9MgR8dTROf8AAAAABJRU5ErkJggg==", // Found one
    alt: "Shadcn/ui",
    widthClass: "w-10 md:w-10", // Shadcn logo is wider, adjust
  },
  {
    id: "redis",
    name: "Redis",
    src: "https://miro.medium.com/v2/resize:fit:1200/1*i1d88Q8NNrRv6kjf7Ssw4g.png",
    alt: "Redis Logo",
  },
  {
    id: "nodejs",
    name: "Node.js",
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6UYF-9TNxiCvgCT6quBz4on3Jbq9kSjBRyg&s",
    alt: "Node.js Logo",
  },


 

];

// Animation variants for the container
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1, // Stagger animation for child elements
    },
  },
};

// Animation variants for individual logo items
const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
    },
  },
};

export function GridRow() {
  return (
    <motion.div
      className="w-full py-12 md:py-20 px-4 sm:px-6 lg:px-8 " // Darker background for contrast
      variants={containerVariants}
      initial="hidden"
      animate="visible" // Or use `whileInView="visible"` and `viewport={{ once: true }}` for scroll-triggered animation
    >
      <div className="max-w-5xl mx-auto text-center">
        <motion.h1
          className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-800 via-blue-700 to-blue-400 bg-clip-text text-transparent"
          variants={itemVariants as any} // Type assertion to bypass type error
        >
          Built with a World-Class Technology Stack
        </motion.h1>
        <motion.p
          className="text-md sm:text-lg lg:text-xl text-neutral-400 mb-10 md:mb-16"
          variants={itemVariants as any}
        >
          We leverage cutting-edge technologies to deliver robust, scalable, and
          intelligent SaaS solutions.
        </motion.p>

        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-6 gap-y-8 md:gap-x-8 md:gap-y-10 items-center justify-center"
        // If the parent (motion.div with containerVariants) handles stagger, these children don't need separate variants for entry if they only use the stagger effect.
        // If you want more complex individual animations beyond stagger, add variants here too.
        >
          {techStackLogos.map((logo) => (
            <motion.div
              key={logo.id}
              className="flex justify-center items-center p-2"
              variants={itemVariants as any}
              whileHover={{ scale: 1.1, transition: { duration: 0.2 } }}
            >
              <img
                className={`${logo.widthClass || "w-20 md:w-24 lg:w-28" // Default width, can be overridden
                  } max-h-12 md:max-h-16 object-contain`}
                src={logo.src}
                alt={logo.alt}
                loading="lazy" // Lazy load images
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
