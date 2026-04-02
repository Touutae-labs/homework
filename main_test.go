package main

import (
	"testing"

	"github.com/shopspring/decimal"
	"github.com/stretchr/testify/suite"
)

type BahtTextSuite struct {
	suite.Suite
}

func (s *BahtTextSuite) TestConvertZero() {
	input := decimal.NewFromFloat(0)
	expected := "ศูนย์บาทถ้วน"

	got := ToBahtText(input)
	s.Equal(expected, got)
}

func (s *BahtTextSuite) TestConvertSingleDigits() {
	tests := []struct {
		input    decimal.Decimal
		expected string
	}{
		{decimal.NewFromFloat(1), "หนึ่งบาทถ้วน"},
		{decimal.NewFromFloat(5), "ห้าบาทถ้วน"},
		{decimal.NewFromFloat(9), "เก้าบาทถ้วน"},
	}

	for _, tt := range tests {
		s.Run(tt.expected, func() {
			got := ToBahtText(tt.input)
			s.Equal(tt.expected, got)
		})
	}
}

func (s *BahtTextSuite) TestConvertTens() {
	tests := []struct {
		input    decimal.Decimal
		expected string
	}{
		{decimal.NewFromFloat(10), "สิบบาทถ้วน"},
		{decimal.NewFromFloat(11), "สิบเอ็ดบาทถ้วน"},
		{decimal.NewFromFloat(21), "ยี่สิบเอ็ดบาทถ้วน"},
		{decimal.NewFromFloat(55), "ห้าสิบห้าบาทถ้วน"},
		{decimal.NewFromFloat(99), "เก้าสิบเก้าบาทถ้วน"},
	}

	for _, tt := range tests {
		s.Run(tt.expected, func() {
			got := ToBahtText(tt.input)
			s.Equal(tt.expected, got)
		})
	}
}

func (s *BahtTextSuite) TestHundreds() {
	tests := []struct {
		input    decimal.Decimal
		expected string
	}{
		{decimal.NewFromFloat(100), "หนึ่งร้อยบาทถ้วน"},
		{decimal.NewFromFloat(101), "หนึ่งร้อยเอ็ดบาทถ้วน"},
		{decimal.NewFromFloat(111), "หนึ่งร้อยสิบเอ็ดบาทถ้วน"},
		{decimal.NewFromFloat(222), "สองร้อยยี่สิบสองบาทถ้วน"},
	}

	for _, tt := range tests {
		s.Run(tt.expected, func() {
			got := ToBahtText(tt.input)
			s.Equal(tt.expected, got)
		})
	}
}

func (s *BahtTextSuite) TestThousands() {
	tests := []struct {
		input    decimal.Decimal
		expected string
	}{
		{decimal.NewFromFloat(1000), "หนึ่งพันบาทถ้วน"},
		{decimal.NewFromFloat(1001), "หนึ่งพันเอ็ดบาทถ้วน"},
		{decimal.NewFromFloat(1111), "หนึ่งพันหนึ่งร้อยสิบเอ็ดบาทถ้วน"},
		{decimal.NewFromFloat(2222), "สองพันสองร้อยยี่สิบสองบาทถ้วน"},
	}

	for _, tt := range tests {
		s.Run(tt.expected, func() {
			got := ToBahtText(tt.input)
			s.Equal(tt.expected, got)
		})
	}
}

func (s *BahtTextSuite) TestTensOfThousands() {
	tests := []struct {
		input    decimal.Decimal
		expected string
	}{
		{decimal.NewFromFloat(10000), "หนึ่งหมื่นบาทถ้วน"},
		{decimal.NewFromFloat(10001), "หนึ่งหมื่นเอ็ดบาทถ้วน"},
		{decimal.NewFromFloat(11111), "หนึ่งหมื่นหนึ่งพันหนึ่งร้อยสิบเอ็ดบาทถ้วน"},
		{decimal.NewFromFloat(22222), "สองหมื่นสองพันสองร้อยยี่สิบสองบาทถ้วน"},
	}

	for _, tt := range tests {
		s.Run(tt.expected, func() {
			got := ToBahtText(tt.input)
			s.Equal(tt.expected, got)
		})
	}
}

func (s *BahtTextSuite) TestOneHundredThousands() {
	tests := []struct {
		input    decimal.Decimal
		expected string
	}{
		{decimal.NewFromFloat(100000), "หนึ่งแสนบาทถ้วน"},
		{decimal.NewFromFloat(100001), "หนึ่งแสนเอ็ดบาทถ้วน"},
		{decimal.NewFromFloat(111111), "หนึ่งแสนหนึ่งหมื่นหนึ่งพันหนึ่งร้อยสิบเอ็ดบาทถ้วน"},
		{decimal.NewFromFloat(222222), "สองแสนสองหมื่นสองพันสองร้อยยี่สิบสองบาทถ้วน"},
	}

	for _, tt := range tests {
		s.Run(tt.expected, func() {
			got := ToBahtText(tt.input)
			s.Equal(tt.expected, got)
		})
	}
}

func (s *BahtTextSuite) TestMillions() {
	tests := []struct {
		input    decimal.Decimal
		expected string
	}{
		{decimal.NewFromFloat(1000000), "หนึ่งล้านบาทถ้วน"},
		{decimal.NewFromFloat(2000000), "สองล้านบาทถ้วน"},
		{decimal.NewFromFloat(1234567), "หนึ่งล้านสองแสนสามหมื่นสี่พันห้าร้อยหกสิบเจ็ดบาทถ้วน"},
		{decimal.NewFromFloat(9000000), "เก้าล้านบาทถ้วน"},
	}

	for _, tt := range tests {
		s.Run(tt.expected, func() {
			got := ToBahtText(tt.input)
			s.Equal(tt.expected, got)
		})
	}
}

func (s *BahtTextSuite) TestNegativeAmounts() {
	tests := []struct {
		input    decimal.Decimal
		expected string
	}{
		{decimal.NewFromFloat(-1), "ลบหนึ่งบาทถ้วน"},
		{decimal.NewFromFloat(-1234), "ลบหนึ่งพันสองร้อยสามสิบสี่บาทถ้วน"},
		{decimal.NewFromFloat(-33333.75), "ลบสามหมื่นสามพันสามร้อยสามสิบสามบาทเจ็ดสิบห้าสตางค์"},
	}

	for _, tt := range tests {
		s.Run(tt.expected, func() {
			got := ToBahtText(tt.input)
			s.Equal(tt.expected, got)
		})
	}
}

func (s *BahtTextSuite) TestSatangOnly() {
	tests := []struct {
		input    decimal.Decimal
		expected string
	}{
		{decimal.NewFromFloat(0.01), "หนึ่งสตางค์"},
		{decimal.NewFromFloat(0.50), "ห้าสิบสตางค์"},
		{decimal.NewFromFloat(0.99), "เก้าสิบเก้าสตางค์"},
	}

	for _, tt := range tests {
		s.Run(tt.expected, func() {
			got := ToBahtText(tt.input)
			s.Equal(tt.expected, got)
		})
	}
}

func (s *BahtTextSuite) TestMultiWithSatang() {
	tests := []struct {
		input    decimal.Decimal
		expected string
	}{
		{decimal.NewFromFloat(1234.56), "หนึ่งพันสองร้อยสามสิบสี่บาทห้าสิบหกสตางค์"},
		{decimal.NewFromFloat(33333.75), "สามหมื่นสามพันสามร้อยสามสิบสามบาทเจ็ดสิบห้าสตางค์"},
		{decimal.NewFromFloat(1000000.25), "หนึ่งล้านบาทยี่สิบห้าสตางค์"},
	}

	for _, tt := range tests {
		s.Run(tt.expected, func() {
			got := ToBahtText(tt.input)
			s.Equal(tt.expected, got)
		})
	}
}

func (s *BahtTextSuite) TestLargeAmounts() {
	tests := []struct {
		input    decimal.Decimal
		expected string
	}{
		{decimal.NewFromFloat(123456789), "หนึ่งร้อยยี่สิบสามล้านสี่แสนห้าหมื่นหกพันเจ็ดร้อยแปดสิบเก้าบาทถ้วน"},
		{decimal.RequireFromString("123456789.99"), "หนึ่งร้อยยี่สิบสามล้านสี่แสนห้าหมื่นหกพันเจ็ดร้อยแปดสิบเก้าบาทเก้าสิบเก้าสตางค์"},
		{decimal.RequireFromString("1000000000000000000000000"), "หนึ่งล้านล้านล้านล้านบาทถ้วน"},
	}

	for _, tt := range tests {
		s.Run(tt.expected, func() {
			got := ToBahtText(tt.input)
			s.Equal(tt.expected, got)
		})
	}
}

func TestBahtTextSuite(t *testing.T) {
	suite.Run(t, new(BahtTextSuite))
}
