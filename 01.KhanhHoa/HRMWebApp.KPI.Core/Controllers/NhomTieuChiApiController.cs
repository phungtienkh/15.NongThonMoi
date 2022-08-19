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
    public class NhomTieuChiApiController : ApiController
    {
        [Authorize]
        [Route("")]
        public IEnumerable<NhomTieuChiDTO> GetAll()
        {
            IEnumerable<NhomTieuChiDTO> result = null;
            SessionManager.DoWorkNoTransaction(session =>
            {
                result = session.Query<NhomTieuChi>().Where(q => q.GCRecord == null)
                .OrderBy(q => q.STT).Map<NhomTieuChiDTO>();
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public NhomTieuChiDTO GetById(Guid? id)
        {
            NhomTieuChiDTO result = null;
            SessionManager.DoWorkNoTransaction(session =>
            {
                result = session.Query<NhomTieuChi>().SingleOrDefault(q => q.Id == id)?.Map<NhomTieuChiDTO>();
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public IEnumerable<NhomTieuChiDTO> GetByBoTieuChiId(Guid? boTieuChiId)
        {
            IEnumerable<NhomTieuChiDTO> result = null;
            SessionManager.DoWorkNoTransaction(session =>
            {
                result = session.Query<NhomTieuChi>().Where(q => q.GCRecord == null && q.BoTieuChi.Id == boTieuChiId)
                .OrderBy(q => q.STT).Map<NhomTieuChiDTO>();
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public int PutInsert(NhomTieuChiDTO obj)
        {
            int result = 0;
            SessionManager.DoWork(session =>
            {
                NhomTieuChi item = new NhomTieuChi()
                {
                    Id = Guid.NewGuid(),
                    Name = obj.Name,
                    BoTieuChi = obj.BoTieuChiId.HasValue ? new BoTieuChi() { Id = obj.BoTieuChiId.Value } : null,
                    STT = obj.STT
                };
                session.Save(item);
                result = 1;
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public int PostUpdate(NhomTieuChiDTO obj)
        {
            int result = 0;
            SessionManager.DoWork(session =>
            {
                var item = session.Query<NhomTieuChi>().SingleOrDefault(q => q.Id == obj.Id);
                if (item != null)
                {
                    item.Name = obj.Name;
                    item.BoTieuChi = obj.BoTieuChiId.HasValue ? new BoTieuChi() { Id = obj.BoTieuChiId.Value } : null;
                    item.STT = obj.STT;
                    session.Update(item);
                    result = 1;
                }
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public int Delete(NhomTieuChiDTO obj)
        {
            int result = 0;
            SessionManager.DoWork(session =>
            {
                var item = session.Query<NhomTieuChi>().SingleOrDefault(q => q.Id == obj.Id);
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
