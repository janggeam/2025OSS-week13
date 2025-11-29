import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const API_BASE = "https://6915405984e8bd126af939c3.mockapi.io/user";

export default function UpdatePage() {
  const { id } = useParams();           //id가 있으면 수정, 없으면 추가 
  const navigate = useNavigate();
  const isEditMode = !!id;

  const [title, setTitle] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [location, setLocation] = useState("");
  const [managerName, setManagerName] = useState("");
  const [managerContact, setManagerContact] = useState("");
  const [description, setDescription] = useState("");

  const [updateCount, setUpdateCount] = useState(0); //수정 횟수

  const titleRef = useRef(null);
  const startRef = useRef(null);
  const endRef = useRef(null);

  useEffect(function () {
    if (!isEditMode) return;

    fetch(API_BASE + "/" + id)
      .then(function (res) {
        return res.json();
      })
      .then(function (r) {
        setTitle(r.title || "");
        setStart(r.start || "");
        setEnd(r.end || "");
        setLocation(r.location || "");
        setManagerName(r.manager_name || "");
        setManagerContact(r.manager_contact || "");
        setDescription(r.description || "");
      })
      .catch(function () {
        alert("상세 조회 중 오류가 발생했습니다.");
      });
  }, [id, isEditMode]);

  function handleChange(field, value) {
    if (field === "title") setTitle(value);
    if (field === "start") setStart(value);
    if (field === "end") setEnd(value);
    if (field === "location") setLocation(value);
    if (field === "managerName") setManagerName(value);
    if (field === "managerContact") setManagerContact(value);
    if (field === "description") setDescription(value);

    if (isEditMode) {
      setUpdateCount(function (c) {
        return c + 1;
      });

      const nextData = {
        title: field === "title" ? value : title,
        start: field === "start" ? value : start,
        end: field === "end" ? value : end,
        location: field === "location" ? value : location,
        manager_name: field === "managerName" ? value : managerName,
        manager_contact: field === "managerContact" ? value : managerContact,
        description: field === "description" ? value : description,
      };

      fetch(API_BASE + "/" + id, {
        method: "PUT",
        headers: { "content-type": "application/json; charset=UTF-8" },
        body: JSON.stringify(nextData),
      }).catch(function () {
        console.log("자동 저장(PUT) 중 오류");
      });
    }
  }

  function handleCreateSubmit(e) {
    e.preventDefault();

    if (!title.trim()) {
      alert("title은 필수입니다.");
      if (titleRef.current) titleRef.current.focus();
      return;
    }
    if (!start) {
      alert("start는 필수입니다.");
      if (startRef.current) startRef.current.focus();
      return;
    }
    if (!end) {
      alert("end는 필수입니다.");
      if (endRef.current) endRef.current.focus();
      return;
    }

    const data = {
      title: title.trim(),
      start,
      end,
      location: location.trim(),
      manager_name: managerName.trim(),
      manager_contact: managerContact.trim(),
      description: description.trim(),
    };

    fetch(API_BASE, {
      method: "POST",
      headers: { "content-type": "application/json; charset=UTF-8" },
      body: JSON.stringify(data),
    })
      .then(function (res) {
        return res.json();
      })
      .then(function () {
        alert("추가되었습니다.");
        navigate("/list");
      })
      .catch(function () {
        alert("추가 중 오류가 발생했습니다.");
      });
  }

  return (
    <div className="container my-4" style={{ maxWidth: "800px" }}>
      <h3 className="mb-3">
        {isEditMode ? `행사 수정 (id: ${id})` : "새 행사 추가"}
      </h3>

      <form onSubmit={handleCreateSubmit}>
        <div className="row g-2">
          <div className="col-12">
            <label className="form-label">title</label>
            <input
              ref={titleRef}
              className="form-control"
              value={title}
              onChange={function (e) {
                handleChange("title", e.target.value);
              }}
            />
          </div>

          <div className="col-12 col-md-6">
            <label className="form-label">start</label>
            <input
              ref={startRef}
              type="datetime-local"
              className="form-control"
              value={start}
              onChange={function (e) {
                handleChange("start", e.target.value);
              }}
            />
          </div>

          <div className="col-12 col-md-6">
            <label className="form-label">end</label>
            <input
              ref={endRef}
              type="datetime-local"
              className="form-control"
              value={end}
              onChange={function (e) {
                handleChange("end", e.target.value);
              }}
            />
          </div>

          <div className="col-12 col-md-6">
            <label className="form-label">location</label>
            <input
              className="form-control"
              value={location}
              onChange={function (e) {
                handleChange("location", e.target.value);
              }}
            />
          </div>

          <div className="col-12 col-md-3">
            <label className="form-label">manager_name</label>
            <input
              className="form-control"
              value={managerName}
              onChange={function (e) {
                handleChange("managerName", e.target.value);
              }}
            />
          </div>

          <div className="col-12 col-md-3">
            <label className="form-label">manager_contact</label>
            <input
              className="form-control"
              value={managerContact}
              onChange={function (e) {
                handleChange("managerContact", e.target.value);
              }}
            />
          </div>

          <div className="col-12">
            <label className="form-label">description</label>
            <input
              className="form-control"
              value={description}
              onChange={function (e) {
                handleChange("description", e.target.value);
              }}
            />
          </div>
        </div>

        {!isEditMode && (
          <div className="mt-3">
            <button type="submit" className="btn btn-primary me-2">저장</button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={function () {
                navigate("/list");
              }}
            >취소</button>
          </div>
        )}

        {isEditMode && (
          <div className="mt-3 text-muted">
            이 페이지에서 값이 수정된 횟수: <b>{updateCount}</b> 회
          </div>
        )}
      </form>
    </div>
  );
}
