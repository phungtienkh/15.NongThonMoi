using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using Microsoft.AspNet.Identity;

namespace HRMWebApp.KPI.Core.Security
{
    public class CustomUserManager : UserManager<ApplicationUser>
    {
        public CustomUserManager() : base(new CustomUserSore<ApplicationUser>())
        {
            //We can retrieve Old System Hash Password and can encypt or decrypt old password using custom approach.
            //When we want to reuse old system password as it would be difficult for all users to initiate pwd change as per Idnetity Core hashing.
            this.PasswordHasher = new OldSystemPasswordHasher();
        }
    }

    /// <summary>
    /// Use Custom approach to verify password
    /// </summary>
    public class OldSystemPasswordHasher : PasswordHasher
    {
        public override string HashPassword(string password)
        {
            return base.HashPassword(password);
        }

        public override PasswordVerificationResult VerifyHashedPassword(string hashedPassword, string providedPassword)
        {

            //Here we will place the code of password hashing that is there in our current solucion.This will take cleartext anad hash
            //Just for demonstration purpose I always return true.	
            if (true)
            {


                return PasswordVerificationResult.SuccessRehashNeeded;
            }
            else
            {
                return PasswordVerificationResult.Failed;
            }
        }
    }
}