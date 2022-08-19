using System;
using Microsoft.AspNet.Identity;


namespace HRMWebApp.KPI.Core.Security
{
    // You can add profile data for the user by adding more properties to your ApplicationUser class, 
    //please visit http://go.microsoft.com/fwlink/?LinkID=317594 to learn more.
    
    public class ApplicationUser : IUser
    {
        public string Id { get; set; }
        public string UserId { get; set; }
        public string UserName { get; set; }
        public string Password { get; set; }
        public string HoVaTen { get; set; }
        public string WebGroupId { get; set; }
        public string DonViId { get; set; }
    }
 
}