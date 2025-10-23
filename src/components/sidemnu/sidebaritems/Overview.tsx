import React from 'react'

export default function Overview() {
  return (
    <div>
      <div className="bg-white p-2.5 rounded-3xl ">
        {/* Basic Identity Section */}
        <div className="border border-gray-200 rounded-xl  mb-3 p-6">
          <h2 className="text-blue-600 text-2xl font-semibold mb-5">Basic Identity</h2>
          <div className="grid grid-cols-3 gap-6">
            <div>
              <div className="text-sm text-gray-500 mb-1">Name</div>
              <div className="text-sm font-medium">Ronald Richards</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Employee code</div>
              <div className="text-sm font-medium">ENP001</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Official email</div>
              <div className="text-sm font-medium">Ronald@comp.info</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Reporting Manager</div>
              <div className="text-sm font-medium">John Corner</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Date of Birth</div>
              <div className="text-sm font-medium">27/07/1997</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Age</div>
              <div className="text-sm font-medium">30</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Gender</div>
              <div className="text-sm font-medium">Male</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Blood Group</div>
              <div className="text-sm font-medium">B Negative</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Nationality</div>
              <div className="text-sm font-medium">India</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Country of Birth</div>
              <div className="text-sm font-medium">--</div>
            </div>
          </div>
        </div>

        {/* Employment Details Section */}
        <div className="border border-gray-200 rounded-xl mb-3 p-6">
          <h2 className="text-blue-600 text-2xl font-semibold mb-5">Employment Details</h2>
          <div className="grid grid-cols-3 gap-6">
            <div>
              <div className="text-sm text-gray-500 mb-1">Group Company</div>
              <div className="text-sm font-medium">Bottom Line</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Business Vertical</div>
              <div className="text-sm font-medium">--</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Company (Work Country)</div>
              <div className="text-sm font-medium">UAE</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Branch</div>
              <div className="text-sm font-medium">Middle East</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Location</div>
              <div className="text-sm font-medium">Dubai</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Department</div>
              <div className="text-sm font-medium">IT Sector</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Function</div>
              <div className="text-sm font-medium">--</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Sub Function</div>
              <div className="text-sm font-medium">--</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Designation</div>
              <div className="text-sm font-medium">Product Designer</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Grade</div>
              <div className="text-sm font-medium">--</div>
            </div>
          </div>
        </div>

        {/* Employment Dates & Policies Section */}
        <div className="border border-gray-200 rounded-xl mb-3 p-6">
          <h2 className="text-blue-600 text-2xl font-semibold mb-5">Employment Dates & Policies</h2>
          <div className="grid grid-cols-3 gap-6">
            <div>
              <div className="text-sm text-gray-500 mb-1">Probation End Date</div>
              <div className="text-sm font-medium">--</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Notice Period Days</div>
              <div className="text-sm font-medium">--</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Gratuity Start Date</div>
              <div className="text-sm font-medium">--</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">First Entry Date</div>
              <div className="text-sm font-medium">--</div>
            </div>
          </div>
        </div>

        {/* Benefits & Allowances Section */}
        <div className="border border-gray-200 rounded-xl p-6">
          <h2 className="text-blue-600 text-2xl font-semibold mb-5">Benefits & Allowances</h2>
          <div className="grid grid-cols-3 gap-6">
            <div>
              <div className="text-sm text-gray-500 mb-1">Sharing of Company Accommodation</div>
              <div className="text-sm font-medium">--</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Company Vehicle</div>
              <div className="text-sm font-medium">--</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Company Transportation</div>
              <div className="text-sm font-medium">--</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Enable Meals Allowance Deduction</div>
              <div className="text-sm font-medium">--</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

