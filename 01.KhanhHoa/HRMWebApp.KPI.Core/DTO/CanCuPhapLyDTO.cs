using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using HRMWebApp.Helpers;
using HRMWebApp.KPI.DB.Entities;

namespace HRMWebApp.KPI.Core.DTO
{
    public class CanCuPhapLyDTO
    {
        public CanCuPhapLyDTO()
        {
        }

        public CanCuPhapLyDTO(CanCuPhapLy obj)
        {
            this.Id = obj.Id;
            this.NoiDung = obj.NoiDung;
            this.GCRecord = obj.GCRecord;
            this.FileId = obj.File.Id;
            this.File = new FileUploadDanhGiaDTO(obj.File); 
        }
        public Guid Id { get; set; }
        public string NoiDung { get; set; }
        public int? GCRecord { get; set; }
        public Guid? FileId { get; set; }
        public FileUploadDanhGiaDTO File { get; set; }
    }
}
