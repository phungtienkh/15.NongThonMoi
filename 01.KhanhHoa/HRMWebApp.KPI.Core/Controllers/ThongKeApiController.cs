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
using HRMWebApp.KPI.Core.Helpers;

namespace HRMWebApp.KPI.Core.Controllers
{
    public class ThongKeApiController : ApiController
    {
        //[Authorize]
        [Route("")]
        [HttpGet]
        public ThongKeDTO ThongKe(Guid kyDanhGiaId,Guid BoTieuChiId)
        {
            ThongKeDTO result = new ThongKeDTO();
            SessionManager.DoWorkNoTransaction(session =>
            {
                var danhGias = session.Query<DanhGia>().Where(q => q.KyDanhGia.Id == kyDanhGiaId && q.BoTieuChi.Id == BoTieuChiId);
                var xaPhuongs = session.Query<WebUser>().Where(q => q.GCRecord == null && q.WebGroupId == WebGroupConst.TaiKhoanXaPhuong && danhGias.Any(qq => qq.WebUser.Id == q.Id));
                var boTieuChi = session.Query<BoTieuChi>().Where(q => q.GCRecord == null && q.Id == BoTieuChiId).SingleOrDefault();
                var noiDungTieuChis = session.Query<NoiDungTieuChi>().Where(q => q.TieuChi.NhomTieuChi.BoTieuChi.Id == boTieuChi.Id).OrderBy(q => q.TieuChi.NhomTieuChi.STT).ThenBy(q => q.TieuChi.STT).ThenBy(q => q.STT);
                var danhGiaChiTiets = session.Query<DanhGiaChiTiet>().Where(q => q.DanhGia.KyDanhGia.Id == kyDanhGiaId);
                result.XaPhuong = xaPhuongs.Select(q => q.DonVi.TenDonVi).ToList();
                result.Body = new List<ThongKeBodyDTO>();
                foreach (var noiDung in noiDungTieuChis)
                {
                    if (!result.Body.Any(q => q.TenNhomTieuChi == noiDung.TieuChi.NhomTieuChi.Name))
                    {
                        result.Body.Add(new ThongKeBodyDTO()
                        {
                            TenNhomTieuChi = noiDung.TieuChi.NhomTieuChi.Name,
                            IsBold = true
                        });
                    }
                    var body = new ThongKeBodyDTO()
                    {
                        STT = noiDung.TieuChi.STT ?? 0,
                        TieuChiId = noiDung.TieuChi.Id,
                        TenTieuChi = noiDung.TieuChi.Name,
                        NoiDungTieuChi = noiDung.Name,
                        ChiTieuTheoVung = noiDung.ChiTieuChung,
                        ChiTieuXaPhuong = new List<string>()
                    };
                    foreach (var xaPhuong in xaPhuongs)
                    {
                        var danhGiaChiTiet = danhGiaChiTiets.SingleOrDefault(q => q.NoiDungTieuChi.Id == noiDung.Id
                                                                && q.DanhGia.WebUser.Id == xaPhuong.Id);
                        if (danhGiaChiTiet != null)
                        {
                            body.ChiTieuXaPhuong.Add(danhGiaChiTiet.HuyenDanhGia?.Name ?? string.Empty);
                        }
                    }
                    result.Body.Add(body);

                    int tongNoiDungTieuChi = noiDungTieuChis.Count(q => q.TieuChi.Id == noiDung.TieuChi.Id);
                    int noiDungTieuChiDaThem = result.Body.Count(q => q.TieuChiId == noiDung.TieuChi.Id);
                    if (tongNoiDungTieuChi == noiDungTieuChiDaThem)
                    {
                        var body1 = new ThongKeBodyDTO()
                        {
                            STT = noiDung.TieuChi.STT ?? 0,
                            TenTieuChi = noiDung.TieuChi.Name,
                            NoiDungTieuChi = "Xã đạt tiêu chí " + noiDung.TieuChi.Name,
                            ChiTieuTheoVung = string.Empty,
                            IsBold = true,
                            ChiTieuXaPhuong = new List<string>()
                        };
                        foreach (var xaPhuong in xaPhuongs)
                        {
                            var danhGiaChiTietCuaTieuChi = danhGiaChiTiets.Where(q => q.NoiDungTieuChi.TieuChi.Id == noiDung.TieuChi.Id
                                                                    && q.DanhGia.WebUser.Id == xaPhuong.Id);
                            if (danhGiaChiTietCuaTieuChi != null)
                            {
                                body1.ChiTieuXaPhuong.Add(danhGiaChiTietCuaTieuChi.Any(q => q.HuyenDanhGia == null || q.HuyenDanhGia.Name.ToUpper() != "Đạt".ToUpper()) ? "" : "Đạt");
                            }
                        }
                        result.Body.Add(body1);
                    }
                }
                var body2 = new ThongKeBody2DTO()
                {
                    Name = "Tổng số tiêu chí xã đạt được",
                    ChiTieuXaPhuong = new List<string>()
                };
                var tatCaTieuChi = result.Body.Where(q => q.NoiDungTieuChi != null && q.NoiDungTieuChi.StartsWith("Xã đạt tiêu chí "));
                for (int i = 0; i < xaPhuongs.Count(); i++)
                {
                    var soTieuChiXaDatDuoc = tatCaTieuChi.Where(q => q.ChiTieuXaPhuong[i] == "Đạt").Count();
                    body2.ChiTieuXaPhuong.Add(soTieuChiXaDatDuoc.ToString());
                }
                result.Body2 = new List<ThongKeBody2DTO>();
                result.Body2.Add(body2);

                var footer = new List<ThongKeTongHopChungDTO>()
                {
                    new ThongKeTongHopChungDTO() { Name = "Tổng số xã đạt từ 19 tiêu chí", Min = 19, Max = 100 },
                    new ThongKeTongHopChungDTO() { Name = "Tổng số xã đạt từ 15-18 tiêu chí", Min = 15, Max = 18 },
                    new ThongKeTongHopChungDTO() { Name = "Tổng số xã đạt từ 10-14 tiêu chí", Min = 10, Max = 14 },
                    new ThongKeTongHopChungDTO() { Name = "Tổng số xã đạt từ 5-9 tiêu chí", Min = 5, Max = 9 },
                    new ThongKeTongHopChungDTO() { Name = "Tổng số xã đạt dưới 5 tiêu chí", Min = 0, Max = 4 }
                };
                result.Footer = new List<ThongKeFooterDTO>() {
                    new ThongKeFooterDTO()
                    {
                        Column1 = "Tổng hợp chung",
                        Column2 = "Tổng"
                    }
                };
                foreach (var item in footer)
                {
                    var footerDTO = new ThongKeFooterDTO()
                    {
                        Column1 = item.Name,
                        Column2 = result.Body2.LastOrDefault()?.ChiTieuXaPhuong.Count(q => item.Min <= Convert.ToInt32(q) && Convert.ToInt32(q) <= item.Max).ToString()
                    };
                    result.Footer.Add(footerDTO);
                }
            });
            return result;
        }
    }
}
