"use client";
import {useEffect, useState} from 'react';
import Header from '@/app/components/layout/Header';
import Footer from '@/app/components/layout/Footer';

export default function PrivacyPolicy() {
    const [updated, setUpdated] = useState<string>('');

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setUpdated(new Date().toLocaleDateString());
    }, []);
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      
      <main className="max-w-4xl mx-auto px-6 py-24">
        <h1 className="text-5xl font-bold mb-4">Privacy Policy</h1>
        <p className="text-sm text-gray-500 mb-12">
          Last updated: {updated || 'Loading...'}
        </p>

        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <p>
              This Privacy Policy describes how Dragon Auth collects, uses, 
              and manages your personal information when you use our authentication services. Your 
              privacy and data security are our top priorities.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">Information We Collect</h2>
            <p className="mb-4">
              We collect information to provide and improve our authentication services. This includes:
            </p>
            <div className="space-y-4 ml-4">
              <div>
                <h3 className="text-lg font-semibold text-dragon-green mb-2">Information You Provide</h3>
                <p>
                  When you register for an account, we collect your first name, last name, email 
                  address, and phone number. We also store your password as a secure hash; your 
                  plain-text password is never stored.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-dragon-green mb-2">Project Information</h3>
                <p>
                  We collect the name of the project you register for or join. Your user account 
                  is associated with this project for access control.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-dragon-green mb-2">Automatically Collected Information</h3>
                <p>
                  When you log in, we record the time of your login to update your &quot;last login&quot; 
                  status and for security auditing. This helps us protect your account from 
                  unauthorized access.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">How We Use Your Information</h2>
            <p className="mb-4">
              Your data is used exclusively to operate and secure the Dragon Auth service. Key uses include:
            </p>
            <ul className="space-y-3 ml-4">
              <li className="flex gap-3">
                <span className="text-dragon-green font-bold">•</span>
                <div>
                  <span className="font-semibold text-white">Authentication and Authorization:</span> To 
                  verify your identity when you log in and to enforce access controls based on your 
                  assigned role (user, admin, or superadmin) and project affiliation.
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-dragon-green font-bold">•</span>
                <div>
                  <span className="font-semibold text-white">Account Management:</span> To create and 
                  manage your user profile and associate you with the correct project or tenant.
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-dragon-green font-bold">•</span>
                <div>
                  <span className="font-semibold text-white">Communication:</span> To send you one-time 
                  passwords (OTPs) via services like WhatsApp if you choose to use phone-based login.
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-dragon-green font-bold">•</span>
                <div>
                  <span className="font-semibold text-white">Security:</span> To monitor for and prevent 
                  fraudulent or unauthorized activity and to secure your session using JSON Web Tokens (JWTs).
                </div>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">How We Share and Disclose Your Information</h2>
            <p className="mb-4">
              We do not sell your personal data. We only share it in the following limited circumstances:
            </p>
            <ul className="space-y-3 ml-4">
              <li className="flex gap-3">
                <span className="text-dragon-green font-bold">•</span>
                <div>
                  <span className="font-semibold text-white">With Your Project Admin:</span> If you are a 
                  member of a project, your name, email, and role are visible to the admin(s) and 
                  superadmin(s) of that project on the admin dashboard.
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-dragon-green font-bold">•</span>
                <div>
                  <span className="font-semibold text-white">With Service Providers:</span> We use third-party 
                  services to operate, such as our database provider (Valkey) and communication services for 
                  sending OTPs. These providers are bound by strict data protection agreements and only use 
                  your information to deliver the services we request.
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-dragon-green font-bold">•</span>
                <div>
                  <span className="font-semibold text-white">For Legal Compliance:</span> We may disclose your 
                  information if required by law, subpoena, or other legal processes, or if we have a good-faith 
                  belief that disclosure is necessary to protect our rights, your safety, or the safety of others.
                </div>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">Data Security</h2>
            <p className="mb-4">
              We implement robust security measures to protect your data:
            </p>
            <ul className="space-y-3 ml-4">
              <li className="flex gap-3">
                <span className="text-dragon-green font-bold">•</span>
                <div>
                  <span className="font-semibold text-white">Password Hashing:</span> Your password is never 
                  stored in plain text. We use a strong, one-way hashing algorithm to protect it.
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-dragon-green font-bold">•</span>
                <div>
                  <span className="font-semibold text-white">Data Isolation:</span> Your user data is logically 
                  separated by project. Admins can only see users within their designated project, while 
                  superadmins have global visibility for administrative purposes.
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-dragon-green font-bold">•</span>
                <div>
                  <span className="font-semibold text-white">Secure Sessions:</span> We use JSON Web Tokens (JWTs) 
                  to manage user sessions securely, ensuring that each request is properly authenticated and authorized.
                </div>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">Data Retention</h2>
            <p>
              We retain your personal information for as long as your account is active or as needed to 
              provide you with our services. If you or your project admin deletes your account, your personal 
              data is permanently removed from our active databases, subject to any legal requirements for 
              data retention.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">Changes to This Privacy Policy</h2>
            <p>
              We may update this privacy policy from time to time. If we make significant changes, we will 
              notify you through our service or by other means. We encourage you to review this policy periodically.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">Contact Us</h2>
            <p>
              If you have any questions or concerns about this Privacy Policy or our data practices, please{' '}
              <a href="mailto:vasupal.17.12.2002@gmail.com" className="text-dragon-green hover:underline">
                contact us
              </a>.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
