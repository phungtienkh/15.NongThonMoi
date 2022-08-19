using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace HRMWebApp.KPI.DB.Entities
{
    public class CanCuPhapLy
    {
        public virtual Guid Id { get; set; }
        public virtual string NoiDung { get; set; }
        public virtual int? GCRecord { get; set; }
        public virtual FileUploadDanhGia File { get; set; }
    }
}
