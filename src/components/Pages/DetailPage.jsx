import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const API_BASE = "https://6915405984e8bd126af939c3.mockapi.io/user";

export default function DetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [event, setEvent] = useState(null);

    useEffect(function () {
        fetch(API_BASE + "/" + id)
            .then(function (res) {
                return res.json();
            })
            .then(function (data) {
                setEvent(data);
            })
            .catch(function () {
                alert("상세 조회 중 오류가 발생했습니다.");
            });
    }, [id]);

    function handleDelete() {
        if (!window.confirm("게시물을 삭제할까요?")) return;

        fetch(API_BASE + "/" + id, { method: "DELETE" })
            .then(function () {
                alert("삭제되었습니다.");
                navigate("/list");
            })
            .catch(function () {
                alert("삭제 중 오류가 발생했습니다.");
            });
    }

    if (!event) {  //중요 없으면 detailpage error 뜬다! 
        return (
            <div className="container my-4">
                <p>불러오는 중...</p>
            </div>
        );
    }


    return (
        <div>
            <nav className="navbar bg-body-tertiary">
                <div className="wrap d-flex justify-content-between align-items-center">
                    <div className="navbar-brand fw-bold">CSEE Events</div>
                </div>
            </nav>

            <main className="wrap mt-3">
                <h1 className="mb-3">행사 상세</h1>

                <div className="card">
                    <div className="card-body">
                        <div className="row g-3">
                            <div className="col-12">
                                <div>제목</div>
                                <div>{event.title}</div>
                            </div>

                            <div className="col-12 col-md-6">
                                <div>시작</div>
                                <div>{event.start}</div>
                            </div>

                            <div className="col-12 col-md-6">
                                <div>종료</div>
                                <div>{event.end}</div>
                            </div>

                            <div className="col-12 col-md-6">
                                <div>장소</div>
                                <div>{event.location}</div>
                            </div>

                            <div className="col-12 col-md-3">
                                <div>담당자</div>
                                <div>{event.manager_name}</div>
                            </div>

                            <div className="col-12 col-md-3">
                                <div>연락처</div>
                                <div>{event.manager_contact}</div>
                            </div>

                            <div className="col-12">
                                <div>설명</div>
                                <div>{event.description}</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-3 d-flex gap-2">
                    <button
                        className="btn btn-primary"
                        type="button"
                        onClick={function () {
                            navigate("/update");
                        }}
                    >추가</button>

                    <button
                        className="btn btn-outline-secondary"
                        type="button"
                        onClick={function () {
                            navigate("/update/" + event.id);
                        }}
                    >수정</button>

                    <button
                        className="btn btn-outline-danger"
                        type="button"
                        onClick={handleDelete}
                    >삭제</button>

                    <button
                        className="btn btn-outline-dark"
                        type="button"
                        onClick={function () {
                            navigate("/list");
                        }}
                    >목록</button>
                </div>
            </main>
        </div>
    );
}
