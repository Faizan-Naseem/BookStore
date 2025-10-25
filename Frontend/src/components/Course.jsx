import list from "/src/list.json";
import { Link } from "react-router-dom";
import Cards from "./Cards";
function Course() {
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-30 px-4 dark:bg-slate-900 dark:text-white sticky-navbar pt-20">
        <div className=" justify-center items-center text-center dark:bg-slate-900 dark:text-white ">
          <h1 className="text-2xl font-semibold md:text-4xl ">
            We're delighted too have you{" "}
            <span className="text-pink-500 ">here! :)</span>
          </h1>
          <p className=" mt-10">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora
            beatae autem distinctio fugiat eveniet odit quae recusandae quisquam
            expedita provident! Dolorem maiores, quae pariatur id ullam dicta
            officiis porro culpa laboriosam minus ducimus odit, itaque alias
            incidunt fuga similique. Quis eum asperiores error quas consequuntur
            tempore cum, saepe fugiat perspiciatis.
          </p>
          <Link to="/">
          <button className="bg-pink-500 text-white rounded-md px-3 py-1 mt-6 hover:bg-pink-600 duration-300 " >
           Back
          </button>
          </Link>
          
        </div>
        <div className="grid md:grid-cols-4 grid-cols-1 gap-4 mt-10 mb-10  dark:bg-slate-900 dark:text-white ">
          {list.map((item) => (
            <Cards key={item.id} item={item} />
          ))}
        </div>
      </div>
    </>
  );
}

export default Course;
