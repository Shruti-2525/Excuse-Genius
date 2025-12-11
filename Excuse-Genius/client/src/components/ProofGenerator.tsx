import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Download, FileText, MessageSquare, Receipt, Calendar } from "lucide-react";

type ProofType = "doctors-note" | "screenshot" | "receipt" | "appointment";

interface ProofGeneratorProps {
  excuse?: string;
  onDownload?: (type: ProofType, data: Record<string, string>) => void;
}

export function ProofGenerator({ excuse, onDownload }: ProofGeneratorProps) {
  const [activeTab, setActiveTab] = useState<ProofType>("doctors-note");
  
  const [doctorData, setDoctorData] = useState({
    patientName: "",
    doctorName: "Dr. Sarah Mitchell",
    clinicName: "Westside Medical Center",
    date: new Date().toISOString().split("T")[0],
    diagnosis: "General checkup required",
    notes: excuse || "",
  });

  const [screenshotData, setScreenshotData] = useState({
    senderName: "",
    message: excuse || "",
    timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  });

  const [receiptData, setReceiptData] = useState({
    businessName: "",
    date: new Date().toISOString().split("T")[0],
    items: "Service Fee",
    total: "75.00",
  });

  const [appointmentData, setAppointmentData] = useState({
    name: "",
    location: "",
    date: new Date().toISOString().split("T")[0],
    time: "10:00",
    purpose: excuse || "",
  });

  const handleDownload = () => {
    const data = {
      "doctors-note": doctorData,
      screenshot: screenshotData,
      receipt: receiptData,
      appointment: appointmentData,
    }[activeTab];
    
    onDownload?.(activeTab, data);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="text-center space-y-2">
        <h1 className="font-heading text-3xl font-bold">Proof Generator</h1>
        <p className="text-muted-foreground">
          Create supporting documents for your excuse
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="font-heading text-xl">Document Settings</CardTitle>
            <CardDescription>Customize your proof document</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as ProofType)}>
              <TabsList className="grid grid-cols-4 w-full">
                <TabsTrigger value="doctors-note" className="gap-1 text-xs" data-testid="tab-doctors-note">
                  <FileText className="h-3 w-3" />
                  <span className="hidden sm:inline">Doctor</span>
                </TabsTrigger>
                <TabsTrigger value="screenshot" className="gap-1 text-xs" data-testid="tab-screenshot">
                  <MessageSquare className="h-3 w-3" />
                  <span className="hidden sm:inline">Chat</span>
                </TabsTrigger>
                <TabsTrigger value="receipt" className="gap-1 text-xs" data-testid="tab-receipt">
                  <Receipt className="h-3 w-3" />
                  <span className="hidden sm:inline">Receipt</span>
                </TabsTrigger>
                <TabsTrigger value="appointment" className="gap-1 text-xs" data-testid="tab-appointment">
                  <Calendar className="h-3 w-3" />
                  <span className="hidden sm:inline">Appt</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="doctors-note" className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="patient-name">Patient Name</Label>
                  <Input
                    id="patient-name"
                    value={doctorData.patientName}
                    onChange={(e) => setDoctorData({ ...doctorData, patientName: e.target.value })}
                    placeholder="Your name"
                    data-testid="input-patient-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="doctor-name">Doctor Name</Label>
                  <Input
                    id="doctor-name"
                    value={doctorData.doctorName}
                    onChange={(e) => setDoctorData({ ...doctorData, doctorName: e.target.value })}
                    data-testid="input-doctor-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="clinic-name">Clinic Name</Label>
                  <Input
                    id="clinic-name"
                    value={doctorData.clinicName}
                    onChange={(e) => setDoctorData({ ...doctorData, clinicName: e.target.value })}
                    data-testid="input-clinic-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="visit-date">Visit Date</Label>
                  <Input
                    id="visit-date"
                    type="date"
                    value={doctorData.date}
                    onChange={(e) => setDoctorData({ ...doctorData, date: e.target.value })}
                    data-testid="input-visit-date"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="diagnosis">Diagnosis/Reason</Label>
                  <Textarea
                    id="diagnosis"
                    value={doctorData.diagnosis}
                    onChange={(e) => setDoctorData({ ...doctorData, diagnosis: e.target.value })}
                    data-testid="input-diagnosis"
                  />
                </div>
              </TabsContent>

              <TabsContent value="screenshot" className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="sender-name">Sender Name</Label>
                  <Input
                    id="sender-name"
                    value={screenshotData.senderName}
                    onChange={(e) => setScreenshotData({ ...screenshotData, senderName: e.target.value })}
                    placeholder="Contact name"
                    data-testid="input-sender-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    value={screenshotData.message}
                    onChange={(e) => setScreenshotData({ ...screenshotData, message: e.target.value })}
                    className="min-h-[100px]"
                    data-testid="input-message"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timestamp">Time</Label>
                  <Input
                    id="timestamp"
                    value={screenshotData.timestamp}
                    onChange={(e) => setScreenshotData({ ...screenshotData, timestamp: e.target.value })}
                    data-testid="input-timestamp"
                  />
                </div>
              </TabsContent>

              <TabsContent value="receipt" className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="business-name">Business Name</Label>
                  <Input
                    id="business-name"
                    value={receiptData.businessName}
                    onChange={(e) => setReceiptData({ ...receiptData, businessName: e.target.value })}
                    placeholder="Store or service name"
                    data-testid="input-business-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="receipt-date">Date</Label>
                  <Input
                    id="receipt-date"
                    type="date"
                    value={receiptData.date}
                    onChange={(e) => setReceiptData({ ...receiptData, date: e.target.value })}
                    data-testid="input-receipt-date"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="items">Items/Services</Label>
                  <Textarea
                    id="items"
                    value={receiptData.items}
                    onChange={(e) => setReceiptData({ ...receiptData, items: e.target.value })}
                    data-testid="input-items"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="total">Total Amount</Label>
                  <Input
                    id="total"
                    value={receiptData.total}
                    onChange={(e) => setReceiptData({ ...receiptData, total: e.target.value })}
                    data-testid="input-total"
                  />
                </div>
              </TabsContent>

              <TabsContent value="appointment" className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="appt-name">Your Name</Label>
                  <Input
                    id="appt-name"
                    value={appointmentData.name}
                    onChange={(e) => setAppointmentData({ ...appointmentData, name: e.target.value })}
                    data-testid="input-appt-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={appointmentData.location}
                    onChange={(e) => setAppointmentData({ ...appointmentData, location: e.target.value })}
                    placeholder="Office or venue"
                    data-testid="input-location"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="appt-date">Date</Label>
                    <Input
                      id="appt-date"
                      type="date"
                      value={appointmentData.date}
                      onChange={(e) => setAppointmentData({ ...appointmentData, date: e.target.value })}
                      data-testid="input-appt-date"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="appt-time">Time</Label>
                    <Input
                      id="appt-time"
                      type="time"
                      value={appointmentData.time}
                      onChange={(e) => setAppointmentData({ ...appointmentData, time: e.target.value })}
                      data-testid="input-appt-time"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="purpose">Purpose</Label>
                  <Textarea
                    id="purpose"
                    value={appointmentData.purpose}
                    onChange={(e) => setAppointmentData({ ...appointmentData, purpose: e.target.value })}
                    data-testid="input-purpose"
                  />
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-heading text-xl">Preview</CardTitle>
            <CardDescription>Document preview</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="aspect-[8.5/11] bg-white dark:bg-gray-100 rounded-md border p-6 text-black overflow-hidden">
              {activeTab === "doctors-note" && (
                <div className="space-y-4 text-sm">
                  <div className="text-center border-b pb-4">
                    <h3 className="font-bold text-lg">{doctorData.clinicName || "Medical Center"}</h3>
                    <p className="text-gray-600 text-xs">123 Healthcare Ave, Medical City</p>
                  </div>
                  <div className="space-y-2">
                    <p><strong>Date:</strong> {doctorData.date}</p>
                    <p><strong>Patient:</strong> {doctorData.patientName || "[Patient Name]"}</p>
                    <p><strong>Attending:</strong> {doctorData.doctorName}</p>
                  </div>
                  <div className="border-t border-b py-4 my-4">
                    <p className="font-medium">Medical Certificate</p>
                    <p className="mt-2 text-gray-700">{doctorData.diagnosis}</p>
                  </div>
                  <div className="pt-8">
                    <p className="border-t border-black w-48 pt-1 text-center">
                      {doctorData.doctorName}
                    </p>
                  </div>
                </div>
              )}

              {activeTab === "screenshot" && (
                <div className="bg-gray-100 rounded-lg p-4 max-w-xs mx-auto mt-8">
                  <div className="bg-blue-500 text-white rounded-2xl rounded-br-sm p-3 ml-auto max-w-[80%]">
                    <p className="text-sm">{screenshotData.message || "Your message here..."}</p>
                  </div>
                  <div className="flex justify-end mt-1">
                    <span className="text-xs text-gray-500">{screenshotData.timestamp}</span>
                  </div>
                </div>
              )}

              {activeTab === "receipt" && (
                <div className="space-y-4 text-sm font-mono">
                  <div className="text-center">
                    <h3 className="font-bold">{receiptData.businessName || "Business Name"}</h3>
                    <p className="text-xs text-gray-600">Receipt</p>
                  </div>
                  <div className="border-t border-dashed pt-2">
                    <p>{receiptData.date}</p>
                  </div>
                  <div className="border-t border-dashed py-2">
                    <p>{receiptData.items}</p>
                  </div>
                  <div className="border-t border-dashed pt-2 flex justify-between font-bold">
                    <span>Total:</span>
                    <span>${receiptData.total}</span>
                  </div>
                </div>
              )}

              {activeTab === "appointment" && (
                <div className="space-y-4 text-sm">
                  <div className="text-center">
                    <h3 className="font-bold text-lg">Appointment Confirmation</h3>
                  </div>
                  <div className="space-y-2 mt-6">
                    <p><strong>Name:</strong> {appointmentData.name || "[Your Name]"}</p>
                    <p><strong>Location:</strong> {appointmentData.location || "[Location]"}</p>
                    <p><strong>Date:</strong> {appointmentData.date}</p>
                    <p><strong>Time:</strong> {appointmentData.time}</p>
                    <p><strong>Purpose:</strong> {appointmentData.purpose}</p>
                  </div>
                </div>
              )}
            </div>

            <Button className="w-full" onClick={handleDownload} data-testid="button-download-proof">
              <Download className="h-4 w-4 mr-2" />
              Download as PDF
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
