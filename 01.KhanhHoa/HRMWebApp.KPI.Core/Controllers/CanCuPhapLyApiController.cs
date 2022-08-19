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
    public class CanCuPhapLyApiController : ApiController
    {
        [Authorize]
        [Route("")]
        public IEnumerable<CanCuPhapLyDTO> GetAll()
        {
            List<CanCuPhapLyDTO> result = new List<CanCuPhapLyDTO>();
            SessionManager.DoWorkNoTransaction(session =>
            {
                result = session.Query<CanCuPhapLy>().Where(q => q.GCRecord == null).Map<CanCuPhapLyDTO>();
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public CanCuPhapLyDTO GetById(Guid? id)
        {
            CanCuPhapLyDTO result = new CanCuPhapLyDTO();
            SessionManager.DoWorkNoTransaction(session =>
            {
                result = session.Query<CanCuPhapLy>().SingleOrDefault(q => q.Id == id).Map<CanCuPhapLyDTO>();
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public int PutSaveOrUpdate(CanCuPhapLyDTO obj)
        {
            int result = 0;
            SessionManager.DoWork(session =>
            {
                CanCuPhapLy item = new CanCuPhapLy();
                item.Id = obj.Id == Guid.Empty ? Guid.NewGuid() : obj.Id;
                item.NoiDung = obj.NoiDung;
                if(obj.FileId != null)
                item.File = new FileUploadDanhGia() { Id = obj.FileId.Value};
                session.SaveOrUpdate(item);
                result = 1;
            });
            return result;
        }

        [Authorize]
        [Route("")]
        public int Delete(CanCuPhapLyDTO obj)
        {
            int result = 0;
            SessionManager.DoWork(session =>
            {
                var item = session.Query<CanCuPhapLy>().SingleOrDefault(q => q.Id == obj.Id);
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
