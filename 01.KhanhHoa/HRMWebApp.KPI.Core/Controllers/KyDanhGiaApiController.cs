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
    public class KyDanhGiaApiController : ApiController
    {
        [Authorize]
        [Route("")]
        public IEnumerable<KyDanhGiaDTO> GetKyDanhGia()
        {
            List<KyDanhGiaDTO> result = new List<KyDanhGiaDTO>();
            SessionManager.DoWorkNoTransaction(session =>
            {
                result = session.Query<KyDanhGia>().OrderBy(q => q.TuNgay).Map<KyDanhGiaDTO>();
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public IEnumerable<KyDanhGiaDTO> GetKyDanhGiaTheoNam(int nam)
        {
            List<KyDanhGiaDTO> result = new List<KyDanhGiaDTO>();
            SessionManager.DoWorkNoTransaction(session =>
            {
                result = session.Query<KyDanhGia>().Where(q => q.Nam == nam).OrderBy(q => q.TuNgay).Map<KyDanhGiaDTO>();
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public KyDanhGiaDTO GetKyDanhGiaById(Guid id)
        {
            KyDanhGiaDTO result = new KyDanhGiaDTO();
            SessionManager.DoWorkNoTransaction(session =>
            {
                result = session.Query<KyDanhGia>().SingleOrDefault(q => q.Id == id).Map<KyDanhGiaDTO>();
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public IEnumerable<int> GetKyDanhGiaNam()
        {
            List<int> result = new List<int>();
            SessionManager.DoWorkNoTransaction(session =>
            {
                result = session.Query<KyDanhGia>().Where(q => q.Nam != null)
                    .Select(q => q.Nam.Value).OrderByDescending(q => q).Distinct().ToList();
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public int PutInsertTheoQuy(int nam)
        {
            int result = 0;
            SessionManager.DoWork(session =>
            {
                var isAny = session.Query<KyDanhGia>().Any(q => q.Nam == nam);
                if (!isAny)
                {
                    for (int i = 0; i < 4; i++)
                    {
                        KyDanhGia obj = new KyDanhGia();
                        obj.Id = Guid.NewGuid();
                        obj.TuNgay = new DateTime(nam, i * 3 + 1, 1);
                        obj.DenNgay = obj.TuNgay.Value.AddMonths(3).AddDays(-1);
                        obj.NgayKhoaXa = obj.TuNgay.Value.AddMonths(2).AddDays(14);
                        obj.Nam = nam;
                        obj.Name = "Quý " + (i + 1) + " năm " + nam;
                        session.Save(obj);
                    }
                    result = 1;
                }
                else
                {
                    result = 2;
                }
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public int PutUpDate(KyDanhGiaDTO Obj)
        {
            int result = 0;
            SessionManager.DoWork(session =>
            {
                KyDanhGia objSave = new KyDanhGia();
                objSave.Id = Obj.Id;
                objSave.TuNgay = Obj.TuNgay;
                objSave.DenNgay = Obj.DenNgay;
                objSave.NgayKhoaXa = Obj.NgayKhoaXa;
                objSave.Nam = Obj.Nam;
                objSave.Name = Obj.Name;
                session.Update(objSave);
                result = 1;
            });
            return result;
        }
    }
}
