# --- TerraformとAWSプロバイダーの設定 ---
terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

# 使用するAWSリージョンを指定
provider "aws" {
  region = "ap-northeast-1" # 例: 東京リージョン
}

# --- 変数定義 ---
variable "bucket_name" {
  description = "S3バケットのユニークな名前"
  type        = "string"
  default     = "mirai-risou-systems-website-2025" # グローバルでユニークな名前に変更してください
}

# --- S3バケットの作成 ---
resource "aws_s3_bucket" "site" {
  # bucket = var.bucket_name # Terraform v0.13以降では bucket プレフィックスが非推奨
  bucket_prefix = "${var.bucket_name}-"

  tags = {
    Name        = "Static Website Bucket"
    Project     = "Company Webpage"
  }
}

# --- S3バケットの静的ウェブサイトホスティング設定 ---
resource "aws_s3_bucket_website_configuration" "site" {
  bucket = aws_s3_bucket.site.id

  index_document {
    suffix = "index.html"
  }

  error_document {
    key = "index.html" # SPAのため、エラー時もindex.htmlを返す
  }
}

# --- S3バケットのパブリックアクセスを許可 ---
# CloudFrontからのみアクセスさせるため、通常はブロックしますが、
# ここではS3のウェブサイトエンドポイントに直接アクセスする場合を想定して設定します。
# CloudFrontのみに限定する場合は、後述のコメントを参照してください。
resource "aws_s3_bucket_public_access_block" "site" {
  bucket = aws_s3_bucket.site.id

  block_public_acls       = false
  block_public_policy     = false
  ignore_public_acls      = false
  restrict_public_buckets = false
}

# --- S3バケットポリシーの作成 (パブリック読み取りを許可) ---
resource "aws_s3_bucket_policy" "site" {
  bucket = aws_s3_bucket.site.id
  policy = jsonencode({
    Version = "2012-10-17",
    Statement = [
      {
        Sid       = "PublicReadGetObject",
        Effect    = "Allow",
        Principal = "*",
        Action    = "s3:GetObject",
        Resource  = "${aws_s3_bucket.site.arn}/*"
      }
    ]
  })
  # aws_s3_bucket_public_access_blockに依存することを明示
  depends_on = [aws_s3_bucket_public_access_block.site]
}


# --- CloudFrontディストリビューションの作成 ---
resource "aws_cloudfront_distribution" "s3_distribution" {
  origin {
    # S3バケットのウェブサイトエンドポイントを指定
    domain_name = aws_s3_bucket_website_configuration.site.website_endpoint
    origin_id   = "S3-${var.bucket_name}"

    custom_origin_config {
      http_port              = 80
      https_port             = 443
      origin_protocol_policy = "http-only" # S3ウェブサイトエンドポイントはHTTPのみ
      origin_ssl_protocols   = ["TLSv1.2"]
    }
  }

  enabled             = true
  is_ipv6_enabled     = true
  comment             = "S3 Distribution for company website"
  default_root_object = "index.html"

  # デフォルトのキャッシュ設定
  default_cache_behavior {
    allowed_methods  = ["GET", "HEAD", "OPTIONS"]
    cached_methods   = ["GET", "HEAD"]
    target_origin_id = "S3-${var.bucket_name}"

    forwarded_values {
      query_string = false
      cookies {
        forward = "none"
      }
    }

    viewer_protocol_policy = "redirect-to-https" # HTTPアクセスをHTTPSにリダイレクト
    min_ttl                = 0
    default_ttl            = 3600
    max_ttl                = 86400
  }

  # 閲覧者証明書 (HTTPS) の設定
  viewer_certificate {
    cloudfront_default_certificate = true
  }

  # 制限事項
  restrictions {
    geo_restriction {
      restriction_type = "none" # 制限なし
    }
  }

  # SPA対応: 404エラーをindex.htmlにリダイレクトして200を返す
  custom_error_response {
    error_caching_min_ttl = 10
    error_code            = 404
    response_code         = 200
    response_page_path    = "/index.html"
  }
  custom_error_response {
    error_caching_min_ttl = 10
    error_code            = 403
    response_code         = 200
    response_page_path    = "/index.html"
  }

  tags = {
    Project = "Company Webpage"
  }
}

# --- 出力 ---
output "s3_bucket_name" {
  description = "作成されたS3バケット名"
  value       = aws_s3_bucket.site.id
}

output "s3_website_endpoint" {
  description = "S3静的ウェブサイトのエンドポイントURL"
  value       = "http://${aws_s3_bucket_website_configuration.site.website_endpoint}"
}

output "cloudfront_domain_name" {
  description = "CloudFrontディストリビューションのドメイン名"
  value       = "https://${aws_cloudfront_distribution.s3_distribution.domain_name}"
}
