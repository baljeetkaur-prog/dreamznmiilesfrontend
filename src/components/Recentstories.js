import React from 'react';
import './Recentstories.css'; // Be sure to include the updated CSS below

const stories = [
  {
    image: 'images/image_1.jpg',
    day: '12',
    month: 'February',
    year: '2019',
    title: 'Why Lead Generation is Key for Business Growth',
    link: 'blog-single.html',
  },
  {
    image: 'images/image_2.jpg',
    day: '15',
    month: 'March',
    year: '2019',
    title: 'The Ultimate Guide to Digital Marketing',
    link: 'blog-single.html',
  },
  {
    image: 'images/image_3.jpg',
    day: '18',
    month: 'April',
    year: '2019',
    title: '10 Tips for Your First Travel Adventure',
    link: 'blog-single.html',
  },
];

export default function RecentStories() {
  return (
   <section className="ftco-section bg-light recentstories-section">
      <div className="container">
        <div className="row justify-content-center mb-5 pb-3">
          <div className="col-md-7 heading-section text-center">
            <h2 className="mb-4">Recent Stories</h2>
          </div>
        </div>
        <div className="row d-flex">
          {stories.map((story, index) => (
            <div className="col-md-4 d-flex" key={index}>
              <div className="blog-entry">
                <div
                  className="block-20"
                  style={{
                    backgroundImage: `url(${story.image})`,
                  }}
                >
               <div className="meta-date">
  <span className="day">{story.day}</span>
  <div className="month-year">
    <span className="month">{story.month}</span>
    <span className="year">{story.year}</span>
  </div>
</div>
                </div>
                <div className="text mt-3">
                  <h3 className="heading">
                    <a href={story.link}>{story.title}</a>
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
