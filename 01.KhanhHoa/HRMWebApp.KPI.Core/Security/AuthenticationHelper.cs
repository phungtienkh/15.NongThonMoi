using HRMWebApp.KPI.DB;
using HRMWebApp.KPI.DB.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using NHibernate.Linq;
using HRMWebApp.Helpers;


namespace HRMWebApp.KPI.Core.Security
{
    public static class AuthenticationHelper
    {
        public static ApplicationUser GetUserById(Guid webUserId, string UserName)
        {
            ApplicationUser result = new ApplicationUser();
            SessionManager.DoWorkNoTransaction(session =>
            {
                WebUser webUser = session.Query<WebUser>().SingleOrDefault(w => w.Id == webUserId);
                if (webUser != null)
                {
                    result = new ApplicationUser() {
                        HoVaTen = webUser.HoVaTen,
                        UserId = webUser.Id.ToString(),
                        UserName = UserName,
                        WebGroupId = webUser.WebGroupId.ToString(),
                        DonViId = webUser.DonVi?.Id.ToString()
                    };
                }
            });
            return result;
        }
    }
}
