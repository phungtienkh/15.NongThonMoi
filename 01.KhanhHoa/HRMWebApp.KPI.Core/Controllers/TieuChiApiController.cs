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
    public class TieuChiApiController : ApiController
    {
        [Authorize]
        [Route("")]
        public IEnumerable<TieuChiDTO> GetAll()
        {
            IEnumerable<TieuChiDTO> result = null;
            SessionManager.DoWorkNoTransaction(session =>
            {
                result = session.Query<TieuChi>().Where(q => q.GCRecord == null)
                .OrderBy(q => q.STT).Map<TieuChiDTO>();
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public TieuChiDTO GetById(Guid? id)
        {
            TieuChiDTO result = null;
            SessionManager.DoWorkNoTransaction(session =>
            {
                result = session.Query<TieuChi>().SingleOrDefault(q => q.Id == id)?.Map<TieuChiDTO>();
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public IEnumerable<TieuChiDTO> GetByNhomTieuChiId(Guid? nhomTieuChiId)
        {
            IEnumerable<TieuChiDTO> result = null;
            SessionManager.DoWorkNoTransaction(session =>
            {
                result = session.Query<TieuChi>().Where(q => q.GCRecord == null && q.NhomTieuChi.Id == nhomTieuChiId)
                .OrderBy(q => q.STT).Map<TieuChiDTO>();
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public int PutInsert(TieuChiDTO obj)
        {
            int result = 0;
            SessionManager.DoWork(session =>
            {
                TieuChi item = new TieuChi()
                {
                    Id = Guid.NewGuid(),
                    Name = obj.Name,
                    NhomTieuChi = obj.NhomTieuChiId.HasValue ? new NhomTieuChi() { Id = obj.NhomTieuChiId.Value } : null,
                    STT = obj.STT
                };
                session.Save(item);
                result = 1;
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public int PostUpdate(TieuChiDTO obj)
        {
            int result = 0;
            SessionManager.DoWork(session =>
            {
                var item = session.Query<TieuChi>().SingleOrDefault(q => q.Id == obj.Id);
                if (item != null)
                {
                    item.Name = obj.Name;
                    item.NhomTieuChi = obj.NhomTieuChiId.HasValue ? new NhomTieuChi() { Id = obj.NhomTieuChiId.Value } : null;
                    item.STT = obj.STT;
                    session.Update(item);
                    result = 1;
                }
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public int Delete(TieuChiDTO obj)
        {
            int result = 0;
            SessionManager.DoWork(session =>
            {
                var item = session.Query<TieuChi>().SingleOrDefault(q => q.Id == obj.Id);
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
