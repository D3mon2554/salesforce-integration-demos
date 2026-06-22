import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import {
  buildSignatureHtml,
  signatureTemplates,
} from "../lib/signatureTemplates";

const initialForm = {
  firstName: "",
  lastName: "",
  company: "",
  email: "",
  phone: "",
  website: "",
  serviceInterest: "Salesforce Integration",
  message: "",
  honeypot: "",
};

export default function Home() {
  const [form, setForm] = useState(initialForm);
  const [startedAt] = useState(Date.now());
  const [status, setStatus] = useState({
    loading: false,
    success: false,
    error: "",
    message: "",
    leadId: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setStatus({
      loading: true,
      success: false,
      error: "",
      message: "",
      leadId: "",
    });

    try {
      const response = await fetch("/api/salesforce-lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          startedAt,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Submission failed.");
      }

      setStatus({
        loading: false,
        success: true,
        error: "",
        message: data.message,
        leadId: data.leadId || "",
      });

      setForm(initialForm);
    } catch (error) {
      setStatus({
        loading: false,
        success: false,
        error: error.message,
        message: "",
        leadId: "",
      });
    }
  }

  const [employees, setEmployees] = useState([]);
  const [selectedTemplates, setSelectedTemplates] = useState({});
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [preview, setPreview] = useState(null);
  const [updatingEmployeeId, setUpdatingEmployeeId] = useState("");
  const [updateResults, setUpdateResults] = useState({});

  useEffect(() => {
    async function loadEmployees() {
      try {
        setLoading(true);
        setPageError("");

        const response = await fetch("/api/salesforce-users");
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Could not load Salesforce users.");
        }

        const users = data.users || [];
        setEmployees(users);

        const defaultTemplates = {};

        users.forEach((user) => {
          defaultTemplates[user.id] = signatureTemplates[0]?.id || "sandbox-logic";
        });

        setSelectedTemplates(defaultTemplates);
      } catch (error) {
        setPageError(error.message);
      } finally {
        setLoading(false);
      }
    }

    loadEmployees();
  }, []);

  function handleTemplateChange(employeeId, templateId) {
    setSelectedTemplates((current) => ({
      ...current,
      [employeeId]: templateId,
    }));

    setUpdateResults((current) => ({
      ...current,
      [employeeId]: null,
    }));
  }

  function handlePreview(employee) {
    const templateId = selectedTemplates[employee.id] || signatureTemplates[0]?.id;
    const signatureHtml = buildSignatureHtml(employee, templateId);

    setPreview({
      employee,
      templateId,
      signatureHtml,
    });
  }

  async function handleUpdate(employee) {
    const templateId = selectedTemplates[employee.id] || signatureTemplates[0]?.id;

    setUpdatingEmployeeId(employee.id);

    setUpdateResults((current) => ({
      ...current,
      [employee.id]: null,
    }));

    try {
      const response = await fetch("/api/update-gmail-signature", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user: employee,
          templateId,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Could not update Gmail signature.");
      }

      setUpdateResults((current) => ({
        ...current,
        [employee.id]: {
          type: "success",
          message: data.message,
          updatedAlias: data.updatedAlias,
        },
      }));
    } catch (error) {
      setUpdateResults((current) => ({
        ...current,
        [employee.id]: {
          type: "error",
          message: error.message,
        },
      }));
    } finally {
      setUpdatingEmployeeId("");
    }
  }

  const selectedPreviewTemplateName = useMemo(() => {
    if (!preview) return "";

    return (
      signatureTemplates.find((template) => template.id === preview.templateId)
        ?.name || "Selected Template"
    );
  }, [preview]);

  return (
  <>
    <div className="section-hero">
      <div className="background">
              <Image        src="/img/demo_hero.png"
        alt="Hero Image"
        fill
      />
      </div>
      <div className="section-content padding-top_xx-large padding-bottom_xx-large">
        <div className="container">
          <h1 className="heading">Welcome to the Salesforce Demos</h1>
          <p className="subheading">
            Feel free to explore the various demos showcasing Salesforce integration, automation, and custom development. Each demo includes a walkthrough video and a live form you can test to see how it works in real-time with Salesforce.
          </p>
          <p><strong>Demo 1: </strong> Salesforce Lead Intake & Automation</p>
          <p><strong>Demo 2: </strong> Salesforce + Google Workspace Signature Automation</p>
        </div>
      </div>
    </div>

    <div className="section" >
      <div className="section-content">
        <div className="padding-top_xx-large">
          <h2 className="heading">Salesforce Lead Intake & Automation Demo</h2>
          <p className="paragraph">
            This demo shows how a custom Next.js website can integrate directly with Salesforce to support a real-world lead intake process.
<br /> <br />
When a user submits the form, the website sends the enquiry through a secure server-side API route. The API creates a Lead record in Salesforce using the Salesforce REST API. Once the Lead is created, Salesforce Flow automatically assigns the Lead to a Website Lead Intake Queue, sends an email notification, and creates a follow-up task for review.
<br /> <br />
This demo demonstrates practical experience with Salesforce integration, REST APIs, Flow automation, lead routing, custom fields, queue assignment, email notifications, task creation, and front-end form handling.
          </p>
          <p className="color-lightTeal">
    Watch the walkthrough showing the website form submission, Salesforce Lead
    creation, queue assignment, email notification, and task creation.
  </p>
        </div>
        <div className="padding-top_xx-large">
  <video className="video" controls width="100%"  poster="/img/salesforce-demo-poster.png">
    <source
      src="/videos/salesforce-lead-intake-demo.mp4"
      type="video/mp4"
    />
    Your browser does not support the video tag.
  </video>
        </div>
      </div>
    </div>
    <div className="section">
  <div className="section-content">
    <div className="grid grid-wrap grid-align_horizontal-spread">
  <div className="size_3-of-3 ">
        <h2 className="heading">What Happens After Submit?</h2>

    <ul className="paragraph">
      <li>The user completes the lead form on the website.</li>
      <li>The form submits to a secure Next.js API route.</li>
      <li>The API authenticates with Salesforce using OAuth Client Credentials Flow.</li>
      <li>A new Lead is created in Salesforce.</li>
      <li>Salesforce Flow detects the new portfolio website Lead.</li>
      <li>The Lead is assigned to the Website Lead Intake Queue.</li>
      <li>An email notification is sent.</li>
      <li>A follow-up Task is created on the Lead record.</li>
    </ul>
  </div>
  <div className="size_3-of-3 ">
    <h2 className="heading">Technologies Used</h2>

    <ul className="paragraph">
      <li>Next.js</li>
      <li>React</li>
      <li>Salesforce REST API</li>
      <li>OAuth Client Credentials Flow</li>
      <li>Salesforce Lead Object</li>
      <li>Salesforce Flow Builder</li>
      <li>Custom Lead Fields</li>
      <li>Lead Queue Assignment</li>
      <li>Email Notifications</li>
      <li>Salesforce Tasks</li>
    </ul>
  </div>
    </div>
  </div>
</div>

    { /*
    Form Section 
    In this section, we have a form that collects user information and submits it to Salesforce. The form includes fields for first name, last name, company, email, phone, website, service interest, and a message. It also includes a hidden honeypot field to prevent spam submissions. The form submission is handled by the handleSubmit function, which sends the data to the server and updates the status accordingly.
    */}
    <div className="section" style={{ backgroundColor: "#f9f9f9",borderTop: "5px solid #037490",borderBottom: "5px solid #037490" }}>
      <div className="section-content padding-top_xx-large padding-bottom_xx-large">
        <h2 className="heading">Test the Demo Form</h2>
        <p>Submit the form below to create a demo Lead in Salesforce and trigger the automation flow.</p>
        <div className="Container">
        <div className="formContainer">
          <form onSubmit={handleSubmit}>
          <div className="grid">
            <label className="label">
              First Name
              <input
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                placeholder="Demo"
                className="textInput"
              />
            </label>

            <label className="label">
              Last Name *
              <input
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                placeholder="Lead"
                required
                className="textInput"
              />
            </label>
            <label className="label">
            Company
            <input
            className="textInput"
              name="company"
              value={form.company}
              onChange={handleChange}
              placeholder="Example Consulting"
            />
          </label>
                      <label className="label">
              Email *
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="demo@example.com"
                required
                className="textInput"
              />
            </label>

            <label className="label">
              Phone
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="0123456789"
                className="textInput"
              />
            </label>

                      <label className="label">
            Website
            <input
              name="website"
              value={form.website}
              onChange={handleChange}
              placeholder="https://example.com"
              className="textInput"
            />
          </label>


          </div>
          <div className={`padding-top_x-large `} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <label className="label">
            Service Interest
            <select
              name="serviceInterest"
              value={form.serviceInterest}
              onChange={handleChange}
              className="select"

            >
              <option  value="Insurance Quote">
                Insurance Quote
              </option>
              <option  value="Website Development">Website Development</option>
              <option  value="Salesforce Integration">Salesforce Integration</option>
              <option  value="General Enquiry">General Enquiry</option>
            </select>
          </label>

          <label className="label">
            Message
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="I am interested in a Salesforce-integrated lead intake process."
              rows={5}
              className="textArea"
            />
          </label>
          </div>
          <input
            className="honeyPot"
            name="honeypot"
            value={form.honeypot}
            onChange={handleChange}
            tabIndex="-1"
            autoComplete="off"
          />

          <div className="buttonContainer">
            <button className="submitButton" type="submit" disabled={status.loading}>
            {status.loading ? "Submitting..." : "Submit Lead to Salesforce"}
          </button>
          </div>

          {status.success && (
            <div className="success">
              <strong>Success:</strong> {status.message}
              {status.leadId && <p>Salesforce Lead ID: {status.leadId}</p>}
            </div>
          )}

          {status.error && (
            <div className="error">
              <strong>Error:</strong> {status.error}
            </div>
          )}
        </form>
        </div>
        </div>
        <p className="padding-top_xx-large">Security note: Salesforce credentials are never exposed in the browser. The form submits to a server-side Next.js API route, which authenticates securely with Salesforce.</p>
      </div>
    </div>

    {/* Demo 2 */}
    <div className="section" >
      <div className="section-content">
        <div className="padding-top_xx-large">
          <p className="eyebrow">Salesforce Demo 2</p>
        <h1>Salesforce + Google Workspace Signature Automation</h1>
        <p>
          This demo pulls employee data from Salesforce, allows a signature
          template to be selected per employee, previews the generated email
          signature, and updates the matching Gmail signature in Google
          Workspace.
        </p>
        </div>
        <div className="workflow">
          <div className="workflowStep">
          <span>1</span>
          Pull active users from Salesforce.
        </div>
        <div className="workflowStep">
          <span>2</span>
          Select an email signature template.
        </div>
        <div className="workflowStep">
          <span>3</span>
          Preview the generated HTML signature.
        </div>
        <div className="workflowStep">
          <span>4</span>
          Update the matching Gmail signature.
        </div>

        </div>
                        <div className="padding-top_xx-large">
  <video className="video" controls width="100%"  poster="/img/Demo2.png">
    <source
      src="/videos/demo2.mp4"
      type="video/mp4"
    />
    Your browser does not support the video tag.
  </video>
        </div>
        <div>
                {loading && (
        <section className="statusCard">
          <p>Loading employees from Salesforce...</p>
        </section>
      )}

      {pageError && (
        <section className="statusCard error">
          <strong>Error:</strong> {pageError}
        </section>
      )}

      {!loading && !pageError && (
        <section className="employeeSection">
          <div className="sectionHeading">
            <h2>Salesforce Employees</h2>
            <p>
              Each card represents an active Salesforce user. The email address
              is used to find the matching Google Workspace user before updating
              the Gmail signature.
            </p>
          </div>

          <div className="employeeGrid">
            {employees.map((employee) => {
              const selectedTemplateId =
                selectedTemplates[employee.id] || signatureTemplates[0]?.id;

              const result = updateResults[employee.id];
              const isUpdating = updatingEmployeeId === employee.id;

              return (
                <article className="employeeCard" key={employee.id}>
                  <div className="employeeHeader">
                    <div>
                      <h3>{employee.fullName || "Unnamed User"}</h3>
                      <p>{employee.title || "No title set"}</p>
                    </div>

                    <span className="badge">Salesforce User</span>
                  </div>

                  <div className="employeeDetails">
                    <p>
                      <strong>Email:</strong> {employee.email || "Not set"}
                    </p>
                    <p>
                      <strong>Company:</strong> {employee.company || "Not set"}
                    </p>
                    <p>
                      <strong>Department:</strong>{" "}
                      {employee.department || "Not set"}
                    </p>
                    <p>
                      <strong>Division:</strong>{" "}
                      {employee.division || "Not set"}
                    </p>
                    <p>
                      <strong>Location:</strong>{" "}
                      {[employee.city, employee.country]
                        .filter(Boolean)
                        .join(", ") || "Not set"}
                    </p>
                  </div>

                  <label className="templateSelect">
                    Email Signature Template
                    <select
                      value={selectedTemplateId}
                      onChange={(event) =>
                        handleTemplateChange(employee.id, event.target.value)
                      }
                    >
                      {signatureTemplates.map((template) => (
                        <option key={template.id} value={template.id}>
                          {template.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <div className="actions">
                    <button
                      type="button"
                      className="secondaryButton"
                      onClick={() => handlePreview(employee)}
                    >
                      Preview
                    </button>

                    <button
                      type="button"
                      className="primaryButton"
                      onClick={() => handleUpdate(employee)}
                      disabled={isUpdating || !employee.email}
                    >
                      {isUpdating ? "Updating..." : "Update"}
                    </button>
                  </div>

                  {result && (
                    <div
                      className={
                        result.type === "success"
                          ? "result success"
                          : "result error"
                      }
                    >
                      <strong>
                        {result.type === "success" ? "Success:" : "Error:"}
                      </strong>{" "}
                      {result.message}
                      {result.updatedAlias && (
                        <p>Updated alias: {result.updatedAlias}</p>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {preview && (
        <div className="modalOverlay" onClick={() => setPreview(null)}>
          <div className="modal" onClick={(event) => event.stopPropagation()}>
            <div className="modalHeader">
              <div>
                <p className="eyebrow">Signature Preview</p>
                <h2>{preview.employee.fullName}</h2>
                <p>{selectedPreviewTemplateName}</p>
              </div>

              <button
                type="button"
                className="closeButton"
                onClick={() => setPreview(null)}
              >
                ×
              </button>
            </div>

            <div
              className="signaturePreview"
              dangerouslySetInnerHTML={{ __html: preview.signatureHtml }}
            />

            <div className="modalFooter">
              <button
                type="button"
                className="secondaryButton"
                onClick={() => setPreview(null)}
              >
                Close Preview
              </button>

              <button
                type="button"
                className="primaryButton"
                onClick={() => {
                  handleUpdate(preview.employee);
                  setPreview(null);
                }}
              >
                Update This Signature
              </button>
            </div>
          </div>
        </div>
      )}

        </div>
        <div className="securityNote">
          <h2>Security Note</h2>
        <p>
          Salesforce and Google Workspace credentials are handled only through
          server-side API routes. Secrets, service account keys, and access
          tokens are never exposed in the browser.
        </p>
        </div>
      </div>
    </div>

  </>
  );
}
