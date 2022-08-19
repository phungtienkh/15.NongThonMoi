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
using System.Web;

namespace HRMWebApp.KPI.Core.Controllers
{
    public class DanhGiaApiController : ApiController
    {
        private static DanhGiaApiController instance;
        public static DanhGiaApiController Instance
        {
            get { if (instance == null) instance = new DanhGiaApiController(); return DanhGiaApiController.instance; }
            private set { DanhGiaApiController.instance = value; }
        }
        [Authorize]
        [Route("")]
        public BoTieuChiDTOModel GetDanhGia(Guid userHienTaiId, Guid userDanhGiaId, Guid kyDanhGiaId, Guid BoTieuChiId)
        {
            BoTieuChiDTOModel result = new BoTieuChiDTOModel();
            SessionManager.DoWorkNoTransaction(session =>
            {
                var currDate = DateTime.Today.Date;// DateTime.Today; Convert.ToDateTime("2020/1/1")
                var boTieuChi = session.Query<BoTieuChi>().Where(q => q.Id == BoTieuChiId).FirstOrDefault();
                result = boTieuChi.Map<BoTieuChiDTOModel>();
                var user = session.Query<WebUser>().SingleOrDefault(q => q.Id == userHienTaiId);
                if (user != null)
                {
                    result.IsXaPhuongDanhGia = user.WebGroupId == WebGroupConst.TaiKhoanXaPhuong;
                    result.IsHuyenDanhGia = user.WebGroupId == WebGroupConst.TaiKhoanQuanHuyen;
                }
                var danhGia = session.Query<DanhGia>().SingleOrDefault(q => q.WebUser.Id == userDanhGiaId && q.KyDanhGia.Id == kyDanhGiaId && q.BoTieuChi.Id == BoTieuChiId);
                if (danhGia != null)
                {
                    result.DanhGiaId = danhGia.Id;
                    result.IsXaPhuongDaDanhGia = danhGia.XaPhuongDaDanhGia;
                    result.IsHuyenDaDanhGia = danhGia.HuyenDaDanhGia;
                    if (danhGia.FileUploadXaPhuong != null)
                        result.FileUploadXaPhuong = danhGia.FileUploadXaPhuong.Map<FileUploadDanhGiaDTO>();
                    if (danhGia.FileUploadHuyen != null)
                        result.FileUploadHuyen = danhGia.FileUploadHuyen.Map<FileUploadDanhGiaDTO>();
                    var danhGiaChiTiets = session.Query<DanhGiaChiTiet>().Where(q => q.DanhGia.Id == danhGia.Id);
                    foreach (var nhomTieuChi in result.NhomTieuChis)
                    {
                        foreach (var tieuChi in nhomTieuChi.TieuChis)
                        {
                            foreach (var chiTiet in danhGiaChiTiets)
                            {
                                var noiDungTieuChi = tieuChi.NoiDungTieuChis.SingleOrDefault(q => q.Id == chiTiet.NoiDungTieuChi.Id);
                                if (noiDungTieuChi != null)
                                {
                                    noiDungTieuChi.XaPhuongDanhGia = chiTiet.XaPhuongDanhGia?.Id;
                                    noiDungTieuChi.HuyenDanhGia = chiTiet.HuyenDanhGia?.Id;
                                    noiDungTieuChi.SoLieu = chiTiet.SoLieu;
                                    noiDungTieuChi.HuyenGhiChu = chiTiet.HuyenGhiChu;
                                }
                            }
                        }
                    }
                }
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public int PostDanhGia(BoTieuChiDTOModel obj)
        {
            int result = 0;
            SessionManager.DoWork(session =>
            {
                DateTime? now = DateTime.Now;
                var danhGiaDb = session.Query<DanhGia>().SingleOrDefault(q => q.WebUser.Id == obj.UserId && q.KyDanhGia.Id == obj.KyDanhGiaId && q.BoTieuChi.Id == obj.Id);
                if (danhGiaDb == null)
                {
                    danhGiaDb = new DanhGia();
                    danhGiaDb.Id = Guid.NewGuid();
                    danhGiaDb.WebUser = obj.UserId != null ? new WebUser() { Id = obj.UserId.Value } : null;
                    danhGiaDb.KyDanhGia = new KyDanhGia() { Id = obj.KyDanhGiaId.Value };
                    danhGiaDb.BoTieuChi = new BoTieuChi() { Id = obj.Id };
                }
                else
                {
                    var danhGiaChiTiets = session.Query<DanhGiaChiTiet>().Where(q => q.DanhGia.Id == danhGiaDb.Id);
                    foreach (var chiTiet in danhGiaChiTiets)
                    {
                        session.Delete(chiTiet);
                    }
                }
                if (obj.IsXaPhuongDanhGia.HasValue && obj.IsXaPhuongDanhGia.Value)
                    danhGiaDb.NgayXaPhuongDanhGia = now;
                if (obj.IsHuyenDanhGia.HasValue && obj.IsHuyenDanhGia.Value)
                    danhGiaDb.NgayHuyenDanhGia = now;
                if (obj.IsXaPhuongDaDanhGia.HasValue && obj.IsXaPhuongDaDanhGia.Value)
                    danhGiaDb.XaPhuongDaDanhGia = obj.IsXaPhuongDaDanhGia;
                if (obj.IsHuyenDaDanhGia.HasValue && obj.IsHuyenDaDanhGia.Value)
                    danhGiaDb.HuyenDaDanhGia = obj.IsHuyenDaDanhGia;
                if (obj.FileUploadXaPhuong != null)
                    danhGiaDb.FileUploadXaPhuong = new FileUploadDanhGia() { Id = obj.FileUploadXaPhuong.Id };
                if (obj.FileUploadHuyen != null)
                    danhGiaDb.FileUploadHuyen = new FileUploadDanhGia() { Id = obj.FileUploadHuyen.Id };
                session.SaveOrUpdate(danhGiaDb);

                foreach (var nhomTieuChi in obj.NhomTieuChis)
                {
                    foreach (var tieuChi in nhomTieuChi.TieuChis)
                    {
                        foreach (var noiDungTieuChi in tieuChi.NoiDungTieuChis)
                        {
                            DanhGiaChiTiet item = new DanhGiaChiTiet()
                            {
                                Id = Guid.NewGuid(),
                                DanhGia = new DanhGia() { Id = danhGiaDb.Id },
                                NoiDungTieuChi = new NoiDungTieuChi() { Id = noiDungTieuChi.Id },
                                XaPhuongDanhGia = noiDungTieuChi.XaPhuongDanhGia.HasValue ? new DanhMucDanhGia() { Id = noiDungTieuChi.XaPhuongDanhGia.Value } : null,
                                HuyenDanhGia = noiDungTieuChi.HuyenDanhGia.HasValue ? new DanhMucDanhGia() { Id = noiDungTieuChi.HuyenDanhGia.Value } : null,
                                SoLieu = noiDungTieuChi.SoLieu,
                                HuyenGhiChu = noiDungTieuChi.HuyenGhiChu
                            };
                            session.Save(item);
                        }
                    }
                }
                result = 1;
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public IEnumerable<DanhMucDanhGiaDTO> GetDanhMucDanhGia()
        {
            var result = new List<DanhMucDanhGiaDTO>();
            SessionManager.DoWorkNoTransaction(session =>
            {
                result = session.Query<DanhMucDanhGia>().Map<DanhMucDanhGiaDTO>();
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public IEnumerable<DanhSachXaPhuongDanhGiaDTO> GetListXaPhuongTheoKyDanhGia(Guid kyDanhGiaId, Guid BoTieuChiId)
        {
            List<DanhSachXaPhuongDanhGiaDTO> result = new List<DanhSachXaPhuongDanhGiaDTO>();
            SessionManager.DoWorkNoTransaction(session =>
            {
                result = session.Query<WebUser>().Where(q => q.GCRecord == null && q.WebGroupId == WebGroupConst.TaiKhoanXaPhuong).Map<DanhSachXaPhuongDanhGiaDTO>();
                var webGroups = session.Query<WebGroup>();
                var danhGiaTheoKy = session.Query<DanhGia>().Where(q => q.KyDanhGia.Id == kyDanhGiaId && q.BoTieuChi.Id == BoTieuChiId);
                foreach (var item in result)
                {
                    item.WebGroupName = webGroups.SingleOrDefault(q => q.Id == item.WebGroupId).Name;
                    var danhGia = danhGiaTheoKy.SingleOrDefault(q => q.WebUser.Id == item.Id);
                    if (danhGia != null)
                    {
                        item.XaDaKhoa = danhGia.XaPhuongDaDanhGia;
                        item.HuyenDaKhoa = danhGia.HuyenDaDanhGia;
                        item.NgayXaKhoa = danhGia.NgayXaPhuongDanhGia;
                        item.NgayHuyenKhoa = danhGia.NgayHuyenDanhGia;
                    }
                }
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public int PostHuyKhoa(BoTieuChiDTOModel obj)
        {
            int result = 0;
            SessionManager.DoWork(session =>
            {
                var danhGiaDb = session.Query<DanhGia>().SingleOrDefault(q => q.Id == obj.DanhGiaId);
                if (danhGiaDb != null)
                {
                    danhGiaDb.XaPhuongDaDanhGia = obj.IsXaPhuongDaDanhGia;
                    danhGiaDb.HuyenDaDanhGia = obj.IsHuyenDaDanhGia;
                    session.Update(danhGiaDb);
                    result = 1;
                }
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public int PostHuyKhoa2(Guid webUserId, Guid kyDanhGiaId, Guid BoTieuChiId, int type)
        {
            int result = 0;
            SessionManager.DoWork(session =>
            {
                var danhGiaDb = session.Query<DanhGia>().SingleOrDefault(q => q.WebUser.Id == webUserId && q.KyDanhGia.Id == kyDanhGiaId && q.BoTieuChi.Id == BoTieuChiId);
                if (danhGiaDb != null)
                {
                    if (type == 1) danhGiaDb.XaPhuongDaDanhGia = false;
                    else if (type == 2) danhGiaDb.HuyenDaDanhGia = false;
                    session.Update(danhGiaDb);
                    result = 1;
                }
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public FileUploadDanhGiaDTO GetUpdateDanhGiaFileXaPhuong(Guid danhGiaId, Guid fileId)
        {
            FileUploadDanhGiaDTO result = new FileUploadDanhGiaDTO();
            DanhGia obj = new DanhGia();
            try
            {
                SessionManager.DoWork(session =>
                {
                    obj = session.Query<DanhGia>().SingleOrDefault(q => q.Id == danhGiaId);
                    obj.FileUploadXaPhuong = new FileUploadDanhGia() { Id = fileId };
                    session.SaveOrUpdate(obj);
                    result = session.Query<FileUploadDanhGia>().SingleOrDefault(q => q.Id == fileId).Map<FileUploadDanhGiaDTO>();
                });
                return result;
            }
            catch (Exception e)
            {
                return null;
            }
        }

        [Authorize]
        [Route("")]
        public FileUploadDanhGiaDTO GetUpdateDanhGiaFileHuyen(Guid danhGiaId, Guid fileId)
        {
            FileUploadDanhGiaDTO result = new FileUploadDanhGiaDTO();
            DanhGia obj = new DanhGia();
            try
            {
                SessionManager.DoWork(session =>
                {
                    obj = session.Query<DanhGia>().SingleOrDefault(q => q.Id == danhGiaId);
                    obj.FileUploadHuyen = new FileUploadDanhGia() { Id = fileId };
                    session.SaveOrUpdate(obj);
                    result = session.Query<FileUploadDanhGia>().SingleOrDefault(q => q.Id == fileId).Map<FileUploadDanhGiaDTO>();
                });
                return result;
            }
            catch (Exception e)
            {
                return null;
            }
        }
        [Authorize]
        [Route("")]
        public DanhGia GetById(Guid Id)
        {
            DanhGia result = new DanhGia();
            SessionManager.DoWork(session =>
            {
                result = session.Query<DanhGia>().Where(q => q.Id == Id).FirstOrDefault();
            });
            return result;
        }
        [Authorize]
        [Route("")]
        public FileUploadDanhGia getFileById(Guid Id)
        {
            FileUploadDanhGia result = new FileUploadDanhGia();
            SessionManager.DoWork(session => { result = session.Query<FileUploadDanhGia>().Where(q => q.Id == Id).FirstOrDefault(); });
            return result;
        }
        [Authorize]
        [Route("")]
        public bool getXoaFileXaPhuong(Guid danhGiaId)
        {
            DanhGia result = new DanhGia();
            SessionManager.DoWork(session =>
            {
                result = session.Query<DanhGia>().Where(q => q.Id == danhGiaId).SingleOrDefault();
                result.FileUploadXaPhuong = null;
                session.Update(result);
            });
            return true;
        }
        [Authorize]
        [Route("")]
        public bool getXoaFileHuyen(Guid danhGiaId)
        {
            DanhGia result = new DanhGia();
            SessionManager.DoWork(session =>
            {
                result = session.Query<DanhGia>().Where(q => q.Id == danhGiaId).SingleOrDefault();
                result.FileUploadHuyen = null;
                session.Update(result);
            });
            return true;
        }
    }
}
