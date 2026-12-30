import { ArrowRight, CheckCircle, FileText, Shield, Users, Building } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
// import { Section } from "some-module" // Declare or fix the import for Section

import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function PoliceVerificationPage() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-blue-50 to-indigo-100 py-20">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                                Police Verification via State Department
                            </h1>
                            <p className="text-xl text-gray-600 mb-8">
                                Official police verification services conducted through state police departments. Comprehensive
                                background checks with government authority validation and official documentation for complete peace of
                                mind.
                            </p>
                            <Button size="lg" className="bg-blue-600 hover:bg-blue-700" asChild>
                                <Link href="/contact">
                                    Get Started
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                        </div>
                        <div className="relative">
                            <div className="bg-white rounded-2xl shadow-lg p-8 border">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="bg-blue-100 p-3 rounded-full">
                                        <Building className="h-8 w-8 text-blue-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-lg">Police Verification</h3>
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                            <span className="text-green-600 text-sm">State Department Verified</span>
                                        </div>
                                    </div>
                                </div>
                                <Image
                                    src="/placeholder.svg?height=300&width=400&text=Police+Verification+Process"
                                    alt="Police verification via state department process illustration"
                                    width={400}
                                    height={300}
                                    className="rounded-lg w-full"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Trust Indicators */}
            <section className="py-12 bg-white border-b">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-8">
                        <p className="text-gray-600 font-medium">Built for teams in</p>
                    </div>
                    <div className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center">
                        {["Staffing", "Banking", "Logistics", "Retail", "Healthcare", "Technology"].map((sector) => (
                            <div key={sector} className="text-center">
                                <span className="text-lg font-semibold text-gray-600">{sector}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20">
                {" "}
                {/* Corrected the Section variable usage */}
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <Card className="text-center hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <CheckCircle className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                                <CardTitle>Official Authority</CardTitle>
                                <CardDescription>
                                    Direct verification through state police departments and government authorities
                                </CardDescription>
                            </CardHeader>
                        </Card>

                        <Card className="text-center hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <Users className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                                <CardTitle>Comprehensive Coverage</CardTitle>
                                <CardDescription>
                                    Complete background verification across all state jurisdictions and databases
                                </CardDescription>
                            </CardHeader>
                        </Card>

                        <Card className="text-center hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <FileText className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                                <CardTitle>Official Documentation</CardTitle>
                                <CardDescription>
                                    Government-issued certificates and official documentation for verification
                                </CardDescription>
                            </CardHeader>
                        </Card>

                        <Card className="text-center hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <Shield className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                                <CardTitle>Legal Validity</CardTitle>
                                <CardDescription>
                                    Legally valid verification with full government backing and authentication
                                </CardDescription>
                            </CardHeader>
                        </Card>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-blue-600 text-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl lg:text-4xl font-bold mb-4">Ready for Official Police Verification?</h2>
                    <p className="text-xl mb-8 max-w-2xl mx-auto">
                        Start official police verification through state departments. Get government-backed verification with
                        complete legal validity and official documentation.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button size="lg" variant="secondary" asChild>
                            <Link href="/contact">
                                Start Police Verification
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            className="border-white text-white hover:bg-white hover:text-blue-600 bg-transparent"
                            asChild
                        >
                            <Link href="tel:+918866611427">Call: +91 88666 11427</Link>
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    )
}
