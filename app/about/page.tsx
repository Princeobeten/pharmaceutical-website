import Image from 'next/image';
import Container from '../components/layout/Container';
import { companyInfo } from '../lib/mockData';

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-blue-50 py-16">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                About Emzor Pharmaceutical
              </h1>
              <p className="text-gray-600 mb-6 text-lg">
                Since {companyInfo.founded}, we've been committed to providing quality medicines and healthcare solutions that improve people's lives.
              </p>
              <p className="text-gray-600">
                Our mission is to be the leading pharmaceutical company in Africa, known for innovation, quality, and accessibility.
              </p>
            </div>
            <div className="relative h-[300px] lg:h-[400px]">
              <Image 
                src="https://images.unsplash.com/photo-1587370560942-ad2a04eabb6d?q=80&w=1200&auto=format&fit=crop" 
                alt="Emzor Pharmaceutical Team" 
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover rounded-lg shadow-md"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Our Story Section */}
      <section className="py-16">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Our Story</h2>
            <div className="space-y-6 text-gray-700">
              <p>
                Emzor Pharmaceutical was founded in {companyInfo.founded} with a vision to make quality healthcare products accessible to all. What started as a small local pharmaceutical company has grown into one of Africa's leading healthcare product providers.
              </p>
              <p>
                Our journey began with a commitment to address the healthcare challenges faced by our communities. Through decades of dedication to quality and innovation, we've expanded our product line to include a wide range of medications, supplements, and healthcare products.
              </p>
              <p>
                Today, Emzor is recognized as a trusted name in pharmaceuticals, with a strong presence across Nigeria and expanding reach throughout Africa. We remain committed to our founding principles of quality, accessibility, and innovation in healthcare.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-blue-50 p-6 rounded-lg text-center">
                <div className="text-blue-600 font-bold text-4xl mb-2">35+</div>
                <p className="text-gray-700">Years of Experience</p>
              </div>
              <div className="bg-blue-50 p-6 rounded-lg text-center">
                <div className="text-blue-600 font-bold text-4xl mb-2">100+</div>
                <p className="text-gray-700">Products</p>
              </div>
              <div className="bg-blue-50 p-6 rounded-lg text-center">
                <div className="text-blue-600 font-bold text-4xl mb-2">10M+</div>
                <p className="text-gray-700">Customers Served</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Our Mission & Vision */}
      <section className="py-16 bg-gray-50">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Mission & Vision</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Guided by our core values, we strive to make a positive impact on healthcare across Africa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-4 text-blue-600">Our Mission</h3>
              <p className="text-gray-700">{companyInfo.mission}</p>
              <div className="mt-6">
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-blue-500 mr-2 mt-0.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                    <span>Develop innovative healthcare solutions</span>
                  </li>
                  <li className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-blue-500 mr-2 mt-0.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                    <span>Ensure accessibility to quality medication</span>
                  </li>
                  <li className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-blue-500 mr-2 mt-0.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                    <span>Improve healthcare outcomes for all</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-4 text-blue-600">Our Vision</h3>
              <p className="text-gray-700">{companyInfo.vision}</p>
              <div className="mt-6">
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-blue-500 mr-2 mt-0.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                    <span>Lead pharmaceutical innovation in Africa</span>
                  </li>
                  <li className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-blue-500 mr-2 mt-0.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                    <span>Expand healthcare accessibility across continents</span>
                  </li>
                  <li className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-blue-500 mr-2 mt-0.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                    <span>Set the standard for pharmaceutical quality</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Leadership Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Meet the dedicated professionals who guide our organization toward excellence and innovation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Team Member 1 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <div className="relative h-80">
                <Image
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop"
                  alt="CEO"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold">Dr. John Emzor</h3>
                <p className="text-blue-600 mb-4">Chief Executive Officer</p>
                <p className="text-gray-600">With over 25 years of experience in pharmaceutical leadership, Dr. Emzor guides our company's strategic vision.</p>
              </div>
            </div>

            {/* Team Member 2 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <div className="relative h-80">
                <Image
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop"
                  alt="COO"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold">Dr. Sarah Okafor</h3>
                <p className="text-blue-600 mb-4">Chief Operations Officer</p>
                <p className="text-gray-600">Dr. Okafor oversees our day-to-day operations, ensuring efficiency and quality across all departments.</p>
              </div>
            </div>

            {/* Team Member 3 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <div className="relative h-80">
                <Image
                  src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&auto=format&fit=crop"
                  alt="Research Director"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold">Dr. Michael Adeyemi</h3>
                <p className="text-blue-600 mb-4">Director of Research & Development</p>
                <p className="text-gray-600">Leading our research team, Dr. Adeyemi is responsible for developing innovative healthcare solutions.</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-600 text-white">
        <Container>
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Join the Emzor Family</h2>
            <p className="mb-8 max-w-2xl mx-auto">
              Discover how our products can support your health and wellness journey. Explore our range of quality pharmaceutical products.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <a href="/products" className="bg-white text-blue-600 hover:bg-gray-100 px-6 py-3 rounded-md font-medium transition-colors">
                View Our Products
              </a>
              <a href="/contact" className="bg-transparent hover:bg-blue-700 border border-white text-white px-6 py-3 rounded-md font-medium transition-colors">
                Contact Us
              </a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
