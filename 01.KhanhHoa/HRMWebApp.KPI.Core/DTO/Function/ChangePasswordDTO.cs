using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace HRMWebApp.KPI.Core.DTO
{
    public class ChangePasswordDTO
    {
        public Guid UserId { get; set; }
        public string PasswordOld { get; set; }
        public string PasswordNew { get; set; }
    }
}
