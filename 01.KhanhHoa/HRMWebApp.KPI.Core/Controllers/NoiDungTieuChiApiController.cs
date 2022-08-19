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
    public class NoiDungTieuChiApiController : ApiController
    {
        [Authorize]
        [Route("")]
        public IEnumerable<NoiDungTieuChiDTO> GetAll()
        {
            IEnumerable<NoiDungTieuChiDTO> result = null;
            SessionManager.DoWorkNoTransaction(session =>
            {
                result = session.Query<NoiDungTieuChi>().Where(q => q.GCRecord == null)
                .OrderBy(q => q.STT).Map<NoiDungTieuChiDTO>();
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public NoiDungTieuChiDTO GetById(Guid? id)
        {
            NoiDungTieuChiDTO result = null;
            SessionManager.DoWorkNoTransaction(session =>
            {
                result = session.Query<NoiDungTieuChi>().SingleOrDefault(q => q.Id == id)?.Map<NoiDungTieuChiDTO>();
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public IEnumerable<NoiDungTieuChiDTO> GetByTieuChiId(Guid? tieuChiId)
        {
            IEnumerable<NoiDungTieuChiDTO> result = null;
            SessionManager.DoWorkNoTransaction(session =>
            {
                result = session.Query<NoiDungTieuChi>().Where(q => q.GCRecord == null && q.TieuChi.Id == tieuChiId)
                .OrderBy(q => q.STT).Map<NoiDungTieuChiDTO>();
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public int PutInsert(NoiDungTieuChiDTO obj)
        {
            int result = 0;
            SessionManager.DoWork(session =>
            {
                NoiDungTieuChi item = new NoiDungTieuChi()
                {
                    Id = Guid.NewGuid(),
                    Name = obj.Name,
                    TieuChi = obj.TieuChiId.HasValue ? new TieuChi() { Id = obj.TieuChiId.Value } : null,
                    ChiTieuChung = obj.ChiTieuChung,
                    ChiTieuTheoVung = obj.ChiTieuTheoVung,
                    MoTa = obj.MoTa,
                    STT = obj.STT
                };
                session.Save(item);
                result = 1;
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public int PostUpdate(NoiDungTieuChiDTO obj)
        {
            int result = 0;
            SessionManager.DoWork(session =>
            {
                var item = session.Query<NoiDungTieuChi>().SingleOrDefault(q => q.Id == obj.Id);
                if (item != null)
                {
                    item.Name = obj.Name;
                    item.TieuChi = obj.TieuChiId.HasValue ? new TieuChi() { Id = obj.TieuChiId.Value } : null;
                    item.ChiTieuChung = obj.ChiTieuChung;
                    item.ChiTieuTheoVung = obj.ChiTieuTheoVung;
                    item.MoTa = obj.MoTa;
                    item.STT = obj.STT;
                    session.Update(item);
                    result = 1;
                }
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public int Delete(NoiDungTieuChiDTO obj)
        {
            int result = 0;
            SessionManager.DoWork(session =>
            {
                var item = session.Query<NoiDungTieuChi>().SingleOrDefault(q => q.Id == obj.Id);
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
