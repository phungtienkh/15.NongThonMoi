using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using HRMWebApp.KPI.DB.Entities;
using HRMWebApp.KPI.Core.DTO;
using HRMWebApp.KPI.DB;
using NHibernate.Linq;
using HRMWebApp.Helpers;
using System.Web.Http;
using HRMWebApp.KPI.Core.Security;
using Microsoft.AspNet.Identity;

namespace HRMWebApp.KPI.Core.Controllers
{
    public class WebUserApiController : ApiController
    {
        [Authorize]
        [Route("")]
        public ApplicationUser GetWebUserByUsernameAndPassword(string user, string pass)
        {
            try
            {
                ApplicationUser result = null;
                SessionManager.DoWorkNoTransaction(session =>
                {
                    result = session.Query<WebUser>().SingleOrDefault(q => q.GCRecord == null && q.UserName == user && q.Password == pass && q.HoatDong.Value == true)?.Map<ApplicationUser>();
                });
                return result;
            }
            catch (Exception ex)
            {

                throw ex;
            }
        }
        [Authorize]
        [Route("")]
        public ApplicationUser GetWebUserByEmail(string email)
        {
            var result = new ApplicationUser();
            SessionManager.DoWorkNoTransaction(session =>
            {
                result = session.Query<WebUser>().SingleOrDefault(q => q.Email == email).Map<ApplicationUser>();
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public IEnumerable<WebUserDTO> GetListUser()
        {
            List<WebUserDTO> result = new List<WebUserDTO>();
            SessionManager.DoWorkNoTransaction(session =>
            {
                result = session.Query<WebUser>().Where(q => q.GCRecord == null).Map<WebUserDTO>();
                var webGroups = session.Query<WebGroup>();
                foreach (var item in result)
                {
                    item.WebGroupName = webGroups.SingleOrDefault(q => q.Id == item.WebGroupId).Name;
                }
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public WebUserDTO GetUserById(Guid id)
        {
            WebUserDTO result = new WebUserDTO();
            SessionManager.DoWorkNoTransaction(session =>
            {
                result = session.Query<WebUser>().SingleOrDefault(q => q.Id == id).Map<WebUserDTO>();
                result.Password = null;
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public int PutInsertUser(WebUserDTO obj)
        {
            int result = 0;
            SessionManager.DoWork(session =>
            {
                if (session.Query<WebUser>().Where(q => q.UserName == obj.UserName).Count() > 0)
                {
                    result = 2;
                }
                else
                {
                    var objDB = new WebUser()
                    {
                        Id = Guid.NewGuid(),
                        UserName = obj.UserName,
                        Email = obj.Email,
                        Password = !string.IsNullOrEmpty(obj.Password) ? Helper.getMd5Hash(obj.Password) : null,
                        HoatDong = obj.HoatDong,
                        HoVaTen = obj.HoVaTen,
                        WebGroupId = obj.WebGroupId,
                        DonVi = new DonVi() { Id = obj.DonVi.Id }
                    };
                    session.Save(objDB);
                }
                result = 1;
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public int PostUpdateUser(WebUserDTO obj)
        {
            int result = 0;
            SessionManager.DoWork(session =>
            {
                var objDB = session.Query<WebUser>().SingleOrDefault(q => q.Id == obj.Id);
                if (objDB != null)
                {
                    if (objDB.UserName != obj.UserName && session.Query<WebUser>().Where(q => q.UserName == obj.UserName).Count() > 0)
                    {
                        result = 2;
                    }
                    else
                    {
                        objDB.UserName = obj.UserName;
                        objDB.Email = obj.Email;
                        if (!string.IsNullOrEmpty(obj.Password))
                            objDB.Password = Helper.getMd5Hash(obj.Password);
                        objDB.HoatDong = obj.HoatDong;
                        objDB.HoVaTen = obj.HoVaTen;
                        objDB.WebGroupId = obj.WebGroupId;
                        objDB.DonVi = new DonVi() { Id = obj.DonVi.Id };
                        session.Update(objDB);
                        result = 1;
                    }
                }
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public int DeleteUser(WebUserDTO obj)
        {
            int result = 0;
            SessionManager.DoWork(session =>
            {
                var objDB = session.Query<WebUser>().SingleOrDefault(q => q.Id == obj.Id);
                if (objDB != null)
                {
                    objDB.GCRecord = (int)new DateTimeOffset(DateTime.Now).ToUnixTimeSeconds();
                    session.Update(objDB);
                    result = 1;
                }
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public int PostUpdatePassword(ChangePasswordDTO obj)
        {
            int result = 0;
            SessionManager.DoWork(session =>
            {
                var objDB = session.Query<WebUser>().SingleOrDefault(q => q.Id == obj.UserId);
                if (objDB != null)
                {
                    if (objDB.Password == Helper.getMd5Hash(obj.PasswordOld))
                    {
                        objDB.Password = Helper.getMd5Hash(obj.PasswordNew);
                        session.Update(objDB);
                        result = 1;
                    }
                    else
                    {
                        result = 2;
                    }
                }
            });
            return result;
        }
    }
}
