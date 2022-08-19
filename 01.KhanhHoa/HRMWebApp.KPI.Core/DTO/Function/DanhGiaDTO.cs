using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace HRMWebApp.KPI.Core.DTO
{
    public class BoTieuChiDTOModel
    {
        public Guid Id { get; set; }
        public string Name { get; set; }
        public int? GCRecord { get; set; }
        public IList<NhomTieuChiDTOModel> NhomTieuChis { get; set; }

        public Guid? DanhGiaId { get; set; }
        public Guid? UserId { get; set; }
        public Guid? KyDanhGiaId { get; set; }
        public bool? IsXaPhuongDanhGia { get; set; }
        public bool? IsHuyenDanhGia { get; set; }
        public bool? IsXaPhuongDaDanhGia { get; set; }
        public bool? IsHuyenDaDanhGia { get; set; }
        public FileUploadDanhGiaDTO FileUploadXaPhuong { get; set; } 
        public FileUploadDanhGiaDTO FileUploadHuyen { get; set; } 
        public Guid? BoTieuChiId { get; set; } 
    }
    public class NhomTieuChiDTOModel
    {
        public Guid Id { get; set; }
        public string Name { get; set; }
        public Guid? BoTieuChiId { get; set; }
        public int? STT { get; set; }
        public int? GCRecord { get; set; }
        public IList<TieuChiDTOModel> TieuChis { get; set; }
    }
    public class TieuChiDTOModel
    {
        public Guid Id { get; set; }
        public string Name { get; set; }
        public Guid? NhomTieuChiId { get; set; }
        public int? STT { get; set; }
        public int? GCRecord { get; set; }
        public IList<NoiDungTieuChiDTOModel> NoiDungTieuChis { get; set; }
    }
    public class NoiDungTieuChiDTOModel
    {
        public Guid Id { get; set; }
        public string Name { get; set; }
        public Guid? TieuChiId { get; set; }
        public int? STT { get; set; }
        public string ChiTieuChung { get; set; }
        public string ChiTieuTheoVung { get; set; }
        public string MoTa { get; set; }
        public string SoLieu { get; set; }
        public int? GCRecord { get; set; }

        public Guid? XaPhuongDanhGia { get; set; }
        public Guid? HuyenDanhGia { get; set; }
        public string HuyenGhiChu { get; set; }
    }
}
