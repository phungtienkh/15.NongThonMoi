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
    public class DonViApiController : ApiController
    {
        [Authorize]
        [Route("")]
        public IEnumerable<DonViDTO> GetAll()
        {
            IEnumerable<DonViDTO> result = null;
            SessionManager.DoWorkNoTransaction(session =>
            {
                result = session.Query<DonVi>().Where(q => q.GCRecord == null).Map<DonViDTO>();
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public DonViDTO GetById(Guid? id)
        {
            DonViDTO result = null;
            SessionManager.DoWorkNoTransaction(session =>
            {
                result = session.Query<DonVi>().SingleOrDefault(q => q.Id == id)?.Map<DonViDTO>();
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public DonViDTO PutInsert(DonViDTO obj)
        {
            DonViDTO result = null;
            SessionManager.DoWork(session =>
            {
                DonVi item = new DonVi()
                {
                    Id = Guid.NewGuid(),
                    TenDonVi = obj.TenDonVi,
                    Parent = new DonVi() { Id = obj.Parent.Id }
                };
                session.Save(item);
                result = item.Map<DonViDTO>();
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public int PostUpdate(DonViDTO obj)
        {
            int result = 0;
            SessionManager.DoWork(session =>
            {
                var item = session.Query<DonVi>().SingleOrDefault(q => q.Id == obj.Id);
                if (item != null)
                {
                    item.TenDonVi = obj.TenDonVi;
                    item.Parent = new DonVi() { Id = obj.Parent.Id };
                    session.Update(item);
                    result = 1;
                }
            });
            return result;
        }
        [Authorize]
        [Route("")]
        public int PutSaveOrUpdate(DonViDTO obj)
        {
            int result = 0;
            DonVi ObjSave = new DonVi();
            SessionManager.DoWork(session =>
            {
                ObjSave.Id = obj.Id == Guid.Empty ? Guid.NewGuid() : obj.Id;
                ObjSave.TenDonVi = obj.TenDonVi;
                ObjSave.Parent = new DonVi() { Id = obj.ParentId.Value };
                session.SaveOrUpdate(ObjSave);
                result = 1;
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public int Delete(DonViDTO obj)
        {
            int result = 0;
            SessionManager.DoWork(session =>
            {
                var item = session.Query<DonVi>().SingleOrDefault(q => q.Id == obj.Id);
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
