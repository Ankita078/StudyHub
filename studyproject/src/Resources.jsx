import "./resource.css";

import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

function Resources() {

    const navigate = useNavigate();

    /*
        Temporary frontend data.

        Backend integration ke time isi structure mein
        API se resources aa sakte hain.
    */

    const [resources, setResources] = useState([
        {
            id: 1,
            title: "Java Full Stack Notes",
            description: "Core Java, Collections and Spring Boot study material.",
            category: "Java",
            uploadedBy: "Ankita",
            createdAt: "2026-09-08",
            downloads: 12
        },

        {
            id: 2,
            title: "DSA Revision Sheet",
            description: "Important arrays, linked lists and stack questions.",
            category: "DSA",
            uploadedBy: "Sonali",
            createdAt: "2026-09-06",
            downloads: 8
        },

        {
            id: 3,
            title: "React Notes",
            description: "React fundamentals, components and hooks.",
            category: "React",
            uploadedBy: "Ankita",
            createdAt: "2026-09-04",
            downloads: 15
        },

        {
            id: 4,
            title: "Aptitude Practice",
            description: "Quantitative aptitude questions for placement preparation.",
            category: "Aptitude",
            uploadedBy: "Mus",
            createdAt: "2026-09-02",
            downloads: 6
        }
    ]);


    const [searchText, setSearchText] = useState("");

    const [selectedCategory, setSelectedCategory] =
        useState("All Categories");


    const categories = useMemo(() => {

        const uniqueCategories = [
            ...new Set(
                resources.map(
                    (resource) => resource.category
                )
            )
        ];

        return [
            "All Categories",
            ...uniqueCategories
        ];

    }, [resources]);


    const filteredResources = useMemo(() => {

        return resources.filter((resource) => {

            const matchesSearch =
                resource.title
                    .toLowerCase()
                    .includes(searchText.toLowerCase()) ||

                resource.description
                    .toLowerCase()
                    .includes(searchText.toLowerCase());


            const matchesCategory =
                selectedCategory === "All Categories" ||
                resource.category === selectedCategory;


            return (
                matchesSearch &&
                matchesCategory
            );

        });

    }, [
        resources,
        searchText,
        selectedCategory
    ]);


    const formatDate = (date) => {

        if (!date) {
            return "Unknown date";
        }

        return new Date(date).toLocaleDateString(
            "en-US",
            {
                day: "numeric",
                month: "short",
                year: "numeric"
            }
        );
    };


    const handleSearch = () => {

        /*
            Search filtering already happens automatically.
            This button is kept because it matches the
            backend/reference design.
        */

        console.log(
            "Searching resources:",
            searchText
        );
    };


    const handlePreview = (resource) => {

        alert(
            `Previewing: ${resource.title}`
        );
    };


    const handleDownload = (resource) => {

        /*
            Backend integration ke time yahan actual
            resource download URL use hoga.
        */

        setResources((previousResources) =>
            previousResources.map((item) =>
                item.id === resource.id
                    ? {
                        ...item,
                        downloads:
                            item.downloads + 1
                    }
                    : item
            )
        );

        alert(
            `Downloading ${resource.title}`
        );
    };


    const handleUpload = () => {

        /*
            Upload page/modal backend integration
            ke time connect hoga.
        */

        alert(
            "Resource upload will be connected with the backend."
        );
    };


    return (
        <div className="resources-page">

            {/* ================= NAVBAR ================= */}

            <nav className="resources-navbar">

                <div
                    className="resources-logo"
                    onClick={() => navigate("/")}
                >
                    ⚡ StudyHub
                </div>


                <div className="resources-nav-links">

                    <button
                        onClick={() => navigate("/")}
                    >
                        Dashboard
                    </button>

                    <button
                        onClick={() => navigate(-1)}
                    >
                        ← Back
                    </button>

                </div>

            </nav>


            {/* ================= MAIN ================= */}

            <main className="resources-container">


                {/* ================= HEADER ================= */}

                <section className="resources-header">

                    <div className="resources-header-icon">
                        📚
                    </div>


                    <div>

                        <h1>
                            Study Resources
                        </h1>

                        <p>
                            Knowledge shared becomes knowledge multiplied.
                        </p>

                    </div>


                    <button
                        className="upload-resource-btn"
                        onClick={handleUpload}
                    >
                        + Upload Resource
                    </button>

                </section>


                {/* ================= SEARCH ================= */}

                <section className="resource-search">

                    <div className="search-input-wrapper">

                        <span>
                            🔎
                        </span>

                        <input
                            type="text"
                            placeholder="Search your study resources..."
                            value={searchText}
                            onChange={(event) =>
                                setSearchText(
                                    event.target.value
                                )
                            }
                        />

                    </div>


                    <select
                        value={selectedCategory}
                        onChange={(event) =>
                            setSelectedCategory(
                                event.target.value
                            )
                        }
                    >

                        {categories.map(
                            (category) => (
                                <option
                                    key={category}
                                    value={category}
                                >
                                    {category}
                                </option>
                            )
                        )}

                    </select>


                    <button
                        className="resource-search-btn"
                        onClick={handleSearch}
                    >
                        Search
                    </button>

                </section>


                {/* ================= RESULT INFO ================= */}

                <div className="resource-result-info">

                    <div>

                        <h2>
                            📜 The Resource Library
                        </h2>

                        <p>
                            Browse knowledge gathered by fellow students.
                        </p>

                    </div>


                    <span>
                        {filteredResources.length} Resources
                    </span>

                </div>


                {/* ================= RESOURCE GRID ================= */}

                {filteredResources.length === 0 ? (

                    <div className="resource-empty">

                        <div className="empty-icon">
                            📖
                        </div>

                        <h3>
                            No resources found
                        </h3>

                        <p>
                            Try another search or category.
                        </p>

                    </div>

                ) : (

                    <section className="resource-grid">

                        {filteredResources.map(
                            (resource) => (

                                <article
                                    className="resource-card"
                                    key={resource.id}
                                >

                                    {/* CARD TOP */}

                                    <div className="resource-card-top">

                                        <span className="resource-category">
                                            {resource.category}
                                        </span>

                                        <span className="resource-download-count">
                                            ↓ {resource.downloads}
                                        </span>

                                    </div>


                                    {/* TITLE */}

                                    <h3>
                                        {resource.title}
                                    </h3>


                                    {/* DESCRIPTION */}

                                    <p className="resource-description">
                                        {resource.description}
                                    </p>


                                    {/* META */}

                                    <div className="resource-meta">

                                        <span>
                                            👤 {resource.uploadedBy}
                                        </span>

                                        <span>
                                            📜 {formatDate(
                                                resource.createdAt
                                            )}
                                        </span>

                                    </div>


                                    {/* DIVIDER */}

                                    <div className="resource-divider"></div>


                                    {/* ACTIONS */}

                                    <div className="resource-actions">

                                        <button
                                            className="preview-resource-btn"
                                            onClick={() =>
                                                handlePreview(
                                                    resource
                                                )
                                            }
                                        >
                                            ◉ Preview
                                        </button>


                                        <button
                                            className="download-resource-btn"
                                            onClick={() =>
                                                handleDownload(
                                                    resource
                                                )
                                            }
                                        >
                                            ↓ Download
                                        </button>

                                    </div>

                                </article>

                            )
                        )}

                    </section>

                )}

            </main>


            {/* ================= FOOTER ================= */}

            <footer className="resources-footer">

                <h3>
                    StudyHub
                </h3>

                <p>
                    Knowledge • Focus • Progress ⚡
                </p>

            </footer>

        </div>
    );
}

export default Resources;