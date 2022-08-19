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

namespace HRMWebApp.KPI.Core.Controllers
{
    public class BoTieuChiApiController : ApiController
    {
        [Authorize]
        [Route("")]
        public IEnumerable<BoTieuChiDTO> GetAll()
        {
            IEnumerable<BoTieuChiDTO> result = null;
            SessionManager.DoWorkNoTransaction(session =>
            {
                result = session.Query<BoTieuChi>().Where(q => q.GCRecord == null).Map<BoTieuChiDTO>();
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public BoTieuChiDTO GetById(Guid? id)
        {
            BoTieuChiDTO result = null;
            SessionManager.DoWorkNoTransaction(session =>
            {
                result = session.Query<BoTieuChi>().SingleOrDefault(q => q.Id == id)?.Map<BoTieuChiDTO>();
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public IEnumerable<BoTieuChiDTO> GetByYear(string Year, string UserId)
        {
            List<BoTieuChiDTO> result = null;
            SessionManager.DoWorkNoTransaction(session =>
            {
                result = session.Query<BoTieuChi>().Where(q => q.GCRecord == null).Map<BoTieuChiDTO>().ToList();
            });
            List<BoTieuChiDTO> listDelete = new List<BoTieuChiDTO>();
            foreach (BoTieuChiDTO item in result)
            {
                if (item.NamApDung != null && item.WebUserRole != null)
                {

                    if (item.NamApDung.IndexOf(Year) == -1 || (item.WebUserRole.IndexOf(UserId) == -1 && item.WebUserRole.IndexOf("ALL") == -1))
                        listDelete.Add(item);
                }
                else
                    listDelete.Add(item);
            }
            foreach (BoTieuChiDTO item in listDelete)
            {
                result.Remove(item);
            }
            return result;
        }

        [Authorize]
        [Route("")]
        public IEnumerable<BoTieuChiDTO> GetByYearOnly(string Year)
        {
            List<BoTieuChiDTO> result = null;
            SessionManager.DoWorkNoTransaction(session =>
            {
                result = session.Query<BoTieuChi>().Where(q => q.GCRecord == null).Map<BoTieuChiDTO>().ToList();
            });
            List<BoTieuChiDTO> listDelete = new List<BoTieuChiDTO>();
            foreach (BoTieuChiDTO item in result)
            {
                if (item.NamApDung != null && item.WebUserRole != null)
                {

                    if (item.NamApDung.IndexOf(Year) == -1)
                        listDelete.Add(item);
                }
                else
                    listDelete.Add(item);
            }
            foreach (BoTieuChiDTO item in listDelete)
            {
                result.Remove(item);
            }
            return result;
        }

        [Authorize]
        [Route("")]
        public int PutInsert(BoTieuChiDTO obj)
        {
            int result = 0;
            SessionManager.DoWork(session =>
            {
                BoTieuChi item = new BoTieuChi()
                {
                    Id = Guid.NewGuid(),
                    Name = obj.Name,
                    NamApDung = obj.NamApDung
                };
                session.Save(item);
                result = 1;
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public int PostUpdate(BoTieuChiDTO obj)
        {
            int result = 0;
            SessionManager.DoWork(session =>
            {
                var item = session.Query<BoTieuChi>().SingleOrDefault(q => q.Id == obj.Id);
                if (item != null)
                {
                    item.NamApDung = obj.NamApDung;
                    item.WebUserRole = obj.WebUserRole;
                    item.Name = obj.Name;
                    session.Update(item);
                    result = 1;
                }
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public int Delete(BoTieuChiDTO obj)
        {
            int result = 0;
            SessionManager.DoWork(session =>
            {
                var item = session.Query<BoTieuChi>().SingleOrDefault(q => q.Id == obj.Id);
                if (item != null)
                {
                    item.GCRecord = (int)new DateTimeOffset(DateTime.Now).ToUnixTimeSeconds();
                    session.Update(item);
                    result = 1;
                }
            });
            return result;
        }
    }
}
